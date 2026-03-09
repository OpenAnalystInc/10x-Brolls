/**
 * Brand Manager
 * Handles brand/project CRUD operations and storage
 */

import * as fs from "fs";
import * as path from "path";
import {
  Brand,
  Project,
  brandSchema,
  projectSchema,
  defaultBrandColors,
  defaultBrandTypography,
  defaultBrandAssets,
  defaultVideoSettings,
  defaultAnimationSettings,
} from "./brand-types";

const BRANDS_DIR = path.join(process.cwd(), "src", "brands");
const PROJECTS_FILE = path.join(BRANDS_DIR, "projects.json");
const ACTIVE_PROJECT_FILE = path.join(BRANDS_DIR, ".active-project");

// ============================================
// UTILITY FUNCTIONS
// ============================================

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function getBrandFilePath(brandId: string): string {
  return path.join(BRANDS_DIR, `${brandId}.json`);
}

// ============================================
// BRAND OPERATIONS
// ============================================

export function createBrand(config: {
  name: string;
  description?: string;
  colors?: Partial<Brand["colors"]>;
  typography?: Partial<Brand["typography"]>;
}): Brand {
  const now = new Date().toISOString();
  const id = generateId();

  const brand: Brand = {
    id,
    name: config.name,
    description: config.description,
    createdAt: now,
    updatedAt: now,
    colors: { ...defaultBrandColors, ...config.colors },
    typography: { ...defaultBrandTypography, ...config.typography },
    assets: defaultBrandAssets,
    videoSettings: defaultVideoSettings,
    animationSettings: defaultAnimationSettings,
    metadata: {},
  };

  // Validate with schema
  const validated = brandSchema.parse(brand);

  // Save to file
  ensureDir(BRANDS_DIR);
  fs.writeFileSync(getBrandFilePath(id), JSON.stringify(validated, null, 2));

  return validated;
}

export function getBrand(brandId: string): Brand | null {
  const filePath = getBrandFilePath(brandId);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return brandSchema.parse(data);
}

export function updateBrand(brandId: string, updates: Partial<Brand>): Brand | null {
  const brand = getBrand(brandId);
  if (!brand) {
    return null;
  }

  const updatedBrand: Brand = {
    ...brand,
    ...updates,
    id: brand.id, // Prevent ID change
    createdAt: brand.createdAt, // Prevent creation date change
    updatedAt: new Date().toISOString(),
  };

  const validated = brandSchema.parse(updatedBrand);
  fs.writeFileSync(getBrandFilePath(brandId), JSON.stringify(validated, null, 2));

  return validated;
}

export function deleteBrand(brandId: string): boolean {
  const filePath = getBrandFilePath(brandId);
  if (!fs.existsSync(filePath)) {
    return false;
  }

  fs.unlinkSync(filePath);
  return true;
}

export function listBrands(): Brand[] {
  ensureDir(BRANDS_DIR);
  const files = fs.readdirSync(BRANDS_DIR).filter((f) => f.endsWith(".json") && f !== "projects.json");

  return files
    .map((file) => {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(BRANDS_DIR, file), "utf-8"));
        return brandSchema.parse(data);
      } catch {
        return null;
      }
    })
    .filter((b): b is Brand => b !== null);
}

// ============================================
// PROJECT OPERATIONS
// ============================================

function loadProjects(): Project[] {
  ensureDir(BRANDS_DIR);
  if (!fs.existsSync(PROJECTS_FILE)) {
    return [];
  }

  const data = JSON.parse(fs.readFileSync(PROJECTS_FILE, "utf-8"));
  return data.map((p: unknown) => projectSchema.parse(p));
}

function saveProjects(projects: Project[]): void {
  ensureDir(BRANDS_DIR);
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
}

export function createProject(config: {
  name: string;
  description?: string;
  brandId: string;
}): Project {
  // Verify brand exists
  const brand = getBrand(config.brandId);
  if (!brand) {
    throw new Error(`Brand with ID ${config.brandId} not found`);
  }

  const now = new Date().toISOString();
  const id = generateId();

  const project: Project = {
    id,
    name: config.name,
    description: config.description,
    brandId: config.brandId,
    createdAt: now,
    updatedAt: now,
    status: "draft",
    compositions: [],
    outputDir: `./output/${id}`,
    settings: {
      autoSave: true,
      previewQuality: "medium",
    },
  };

  const validated = projectSchema.parse(project);

  // Add to projects list
  const projects = loadProjects();
  projects.push(validated);
  saveProjects(projects);

  // Create project output directory
  ensureDir(path.join(process.cwd(), "output", id));

  return validated;
}

export function getProject(projectId: string): Project | null {
  const projects = loadProjects();
  const project = projects.find((p) => p.id === projectId);
  return project || null;
}

export function updateProject(projectId: string, updates: Partial<Project>): Project | null {
  const projects = loadProjects();
  const index = projects.findIndex((p) => p.id === projectId);

  if (index === -1) {
    return null;
  }

  const project = projects[index];
  const updatedProject: Project = {
    ...project,
    ...updates,
    id: project.id,
    createdAt: project.createdAt,
    updatedAt: new Date().toISOString(),
  };

  const validated = projectSchema.parse(updatedProject);
  projects[index] = validated;
  saveProjects(projects);

  return validated;
}

export function deleteProject(projectId: string): boolean {
  const projects = loadProjects();
  const index = projects.findIndex((p) => p.id === projectId);

  if (index === -1) {
    return false;
  }

  projects.splice(index, 1);
  saveProjects(projects);
  return true;
}

export function listProjects(): Project[] {
  return loadProjects();
}

export function getProjectsByBrand(brandId: string): Project[] {
  return loadProjects().filter((p) => p.brandId === brandId);
}

// ============================================
// ACTIVE PROJECT MANAGEMENT
// ============================================

export function setActiveProject(projectId: string): boolean {
  const project = getProject(projectId);
  if (!project) {
    return false;
  }

  ensureDir(BRANDS_DIR);
  fs.writeFileSync(ACTIVE_PROJECT_FILE, projectId);
  return true;
}

export function getActiveProject(): Project | null {
  if (!fs.existsSync(ACTIVE_PROJECT_FILE)) {
    return null;
  }

  const projectId = fs.readFileSync(ACTIVE_PROJECT_FILE, "utf-8").trim();
  return getProject(projectId);
}

export function getActiveProjectBrand(): Brand | null {
  const project = getActiveProject();
  if (!project) {
    return null;
  }

  return getBrand(project.brandId);
}

export function clearActiveProject(): void {
  if (fs.existsSync(ACTIVE_PROJECT_FILE)) {
    fs.unlinkSync(ACTIVE_PROJECT_FILE);
  }
}

// ============================================
// BRAND ASSET MANAGEMENT
// ============================================

export function addBrandAsset(
  brandId: string,
  assetType: "audio" | "video" | "images",
  category: string,
  assetPath: string
): Brand | null {
  const brand = getBrand(brandId);
  if (!brand) {
    return null;
  }

  const assets = { ...brand.assets };

  if (assetType === "audio") {
    if (category === "background") {
      assets.audio.background = [...assets.audio.background, assetPath];
    } else if (category === "sfx") {
      // For sfx, extract name from path
      const name = path.basename(assetPath, path.extname(assetPath));
      assets.audio.sfx = { ...assets.audio.sfx, [name]: assetPath };
    } else {
      (assets.audio as Record<string, string | undefined>)[category] = assetPath;
    }
  } else if (assetType === "video") {
    if (category === "overlays") {
      assets.video.overlays = [...assets.video.overlays, assetPath];
    } else if (category === "backgrounds") {
      assets.video.backgrounds = [...assets.video.backgrounds, assetPath];
    } else {
      (assets.video as Record<string, string | undefined>)[category] = assetPath;
    }
  } else if (assetType === "images") {
    if (category === "backgrounds") {
      assets.images.backgrounds = [...assets.images.backgrounds, assetPath];
    } else if (category === "patterns") {
      assets.images.patterns = [...assets.images.patterns, assetPath];
    } else if (category === "icons") {
      const name = path.basename(assetPath, path.extname(assetPath));
      assets.images.icons = { ...assets.images.icons, [name]: assetPath };
    }
  }

  return updateBrand(brandId, { assets });
}

// ============================================
// EXPORT BRAND CONFIG FOR REMOTION
// ============================================

export function exportBrandConfig(brandId: string): string {
  const brand = getBrand(brandId);
  if (!brand) {
    throw new Error(`Brand ${brandId} not found`);
  }

  const configCode = `
/**
 * Auto-generated brand configuration for ${brand.name}
 * Generated at: ${new Date().toISOString()}
 */

export const brandConfig = ${JSON.stringify(brand, null, 2)} as const;

export const colors = brandConfig.colors;
export const typography = brandConfig.typography;
export const assets = brandConfig.assets;
export const videoSettings = brandConfig.videoSettings;
export const animationSettings = brandConfig.animationSettings;
`;

  const outputPath = path.join(BRANDS_DIR, `${brandId}.config.ts`);
  fs.writeFileSync(outputPath, configCode);

  return outputPath;
}
