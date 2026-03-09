#!/usr/bin/env node

/**
 * 10x-Brolls CLI
 * Project and Brand Management Command Line Interface
 */

import { Command } from "commander";
import inquirer from "inquirer";
import chalk from "chalk";
import ora from "ora";
import * as BrandManager from "../src/lib/brand-manager";
import { Brand, defaultBrandColors } from "../src/lib/brand-types";

const program = new Command();

program
  .name("10x-brolls")
  .description("Video production CLI with brand management")
  .version("1.0.0");

// ============================================
// STARTUP COMMAND - Main entry point
// ============================================

program
  .command("start")
  .description("Start a new session - prompts for project selection or creation")
  .action(async () => {
    console.log(chalk.blue.bold("\n========================================"));
    console.log(chalk.blue.bold("   Welcome to 10x-Brolls Studio"));
    console.log(chalk.blue.bold("========================================\n"));

    // Check for active project
    const activeProject = BrandManager.getActiveProject();
    if (activeProject) {
      const activeBrand = BrandManager.getBrand(activeProject.brandId);
      console.log(chalk.green(`Active Project: ${activeProject.name}`));
      console.log(chalk.green(`Brand: ${activeBrand?.name || "Unknown"}\n`));

      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: "What would you like to do?",
          choices: [
            { name: "Continue with current project", value: "continue" },
            { name: "Switch to a different project", value: "switch" },
            { name: "Create a new project", value: "new" },
            { name: "Manage brands", value: "brands" },
          ],
        },
      ]);

      if (action === "continue") {
        await launchStudio();
        return;
      } else if (action === "switch") {
        await selectProject();
        return;
      } else if (action === "new") {
        await createNewProject();
        return;
      } else if (action === "brands") {
        await manageBrands();
        return;
      }
    }

    // No active project - show initial setup
    const projects = BrandManager.listProjects();
    const brands = BrandManager.listBrands();

    if (projects.length === 0) {
      console.log(chalk.yellow("No projects found. Let's create your first project!\n"));

      if (brands.length === 0) {
        console.log(chalk.yellow("First, we need to set up a brand for your project.\n"));
        await createNewBrand();
      }

      await createNewProject();
    } else {
      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: "Select an action:",
          choices: [
            { name: "Open existing project", value: "open" },
            { name: "Create new project", value: "new" },
            { name: "Manage brands", value: "brands" },
          ],
        },
      ]);

      if (action === "open") {
        await selectProject();
      } else if (action === "new") {
        await createNewProject();
      } else if (action === "brands") {
        await manageBrands();
      }
    }
  });

// ============================================
// BRAND COMMANDS
// ============================================

const brandCommand = program.command("brand").description("Manage brands");

brandCommand
  .command("create")
  .description("Create a new brand")
  .action(async () => {
    await createNewBrand();
  });

brandCommand
  .command("list")
  .description("List all brands")
  .action(() => {
    const brands = BrandManager.listBrands();
    if (brands.length === 0) {
      console.log(chalk.yellow("No brands found. Create one with: 10x-brolls brand create"));
      return;
    }

    console.log(chalk.blue.bold("\nYour Brands:\n"));
    brands.forEach((brand, index) => {
      console.log(
        `${chalk.cyan((index + 1).toString())}. ${chalk.white.bold(brand.name)} ${chalk.gray(`(${brand.id})`)}`
      );
      console.log(`   Primary Color: ${chalk.hex(brand.colors.primary)("██")} ${brand.colors.primary}`);
      console.log(`   Created: ${new Date(brand.createdAt).toLocaleDateString()}\n`);
    });
  });

brandCommand
  .command("edit <brandId>")
  .description("Edit a brand")
  .action(async (brandId: string) => {
    const brand = BrandManager.getBrand(brandId);
    if (!brand) {
      console.log(chalk.red(`Brand not found: ${brandId}`));
      return;
    }

    await editBrand(brand);
  });

brandCommand
  .command("delete <brandId>")
  .description("Delete a brand")
  .action(async (brandId: string) => {
    const brand = BrandManager.getBrand(brandId);
    if (!brand) {
      console.log(chalk.red(`Brand not found: ${brandId}`));
      return;
    }

    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: `Are you sure you want to delete brand "${brand.name}"?`,
        default: false,
      },
    ]);

    if (confirm) {
      BrandManager.deleteBrand(brandId);
      console.log(chalk.green(`Brand "${brand.name}" deleted successfully.`));
    }
  });

// ============================================
// PROJECT COMMANDS
// ============================================

const projectCommand = program.command("project").description("Manage projects");

projectCommand
  .command("create")
  .description("Create a new project")
  .action(async () => {
    await createNewProject();
  });

projectCommand
  .command("list")
  .description("List all projects")
  .action(() => {
    const projects = BrandManager.listProjects();
    const activeProject = BrandManager.getActiveProject();

    if (projects.length === 0) {
      console.log(chalk.yellow("No projects found. Create one with: 10x-brolls project create"));
      return;
    }

    console.log(chalk.blue.bold("\nYour Projects:\n"));
    projects.forEach((project, index) => {
      const brand = BrandManager.getBrand(project.brandId);
      const isActive = activeProject?.id === project.id;
      const activeMarker = isActive ? chalk.green(" [ACTIVE]") : "";

      console.log(
        `${chalk.cyan((index + 1).toString())}. ${chalk.white.bold(project.name)}${activeMarker}`
      );
      console.log(`   Brand: ${brand?.name || "Unknown"}`);
      console.log(`   Status: ${project.status}`);
      console.log(`   Created: ${new Date(project.createdAt).toLocaleDateString()}\n`);
    });
  });

projectCommand
  .command("select [projectId]")
  .description("Select a project as active")
  .action(async (projectId?: string) => {
    if (projectId) {
      const success = BrandManager.setActiveProject(projectId);
      if (success) {
        const project = BrandManager.getProject(projectId);
        console.log(chalk.green(`Active project set to: ${project?.name}`));
      } else {
        console.log(chalk.red(`Project not found: ${projectId}`));
      }
    } else {
      await selectProject();
    }
  });

// ============================================
// STUDIO COMMAND
// ============================================

program
  .command("studio")
  .description("Launch Remotion Studio with active project")
  .action(async () => {
    await launchStudio();
  });

// ============================================
// HELPER FUNCTIONS
// ============================================

async function createNewBrand(): Promise<Brand> {
  console.log(chalk.blue.bold("\n--- Create New Brand ---\n"));

  const answers = await inquirer.prompt([
    {
      type: "input",
      name: "name",
      message: "Brand name:",
      validate: (input) => input.length > 0 || "Brand name is required",
    },
    {
      type: "input",
      name: "description",
      message: "Brand description (optional):",
    },
    {
      type: "input",
      name: "primaryColor",
      message: "Primary color (hex, e.g., #3B82F6):",
      default: defaultBrandColors.primary,
      validate: (input) => /^#[0-9A-Fa-f]{6}$/.test(input) || "Please enter a valid hex color",
    },
    {
      type: "input",
      name: "secondaryColor",
      message: "Secondary color (hex):",
      default: defaultBrandColors.secondary,
      validate: (input) => /^#[0-9A-Fa-f]{6}$/.test(input) || "Please enter a valid hex color",
    },
    {
      type: "input",
      name: "accentColor",
      message: "Accent color (hex):",
      default: defaultBrandColors.accent,
      validate: (input) => /^#[0-9A-Fa-f]{6}$/.test(input) || "Please enter a valid hex color",
    },
    {
      type: "input",
      name: "backgroundColor",
      message: "Background color (hex):",
      default: defaultBrandColors.background,
      validate: (input) => /^#[0-9A-Fa-f]{6}$/.test(input) || "Please enter a valid hex color",
    },
    {
      type: "input",
      name: "textColor",
      message: "Text color (hex):",
      default: defaultBrandColors.text,
      validate: (input) => /^#[0-9A-Fa-f]{6}$/.test(input) || "Please enter a valid hex color",
    },
    {
      type: "input",
      name: "primaryFont",
      message: "Primary font family:",
      default: "Inter",
    },
    {
      type: "input",
      name: "secondaryFont",
      message: "Secondary font family:",
      default: "Roboto",
    },
  ]);

  const spinner = ora("Creating brand...").start();

  try {
    const brand = BrandManager.createBrand({
      name: answers.name,
      description: answers.description || undefined,
      colors: {
        primary: answers.primaryColor,
        secondary: answers.secondaryColor,
        accent: answers.accentColor,
        background: answers.backgroundColor,
        text: answers.textColor,
        textSecondary: defaultBrandColors.textSecondary,
        success: defaultBrandColors.success,
        warning: defaultBrandColors.warning,
        error: defaultBrandColors.error,
      },
      typography: {
        primaryFont: answers.primaryFont,
        secondaryFont: answers.secondaryFont,
        headingFont: answers.primaryFont,
        bodyFont: answers.secondaryFont,
      },
    });

    spinner.succeed(chalk.green(`Brand "${brand.name}" created successfully!`));
    console.log(chalk.gray(`ID: ${brand.id}\n`));

    return brand;
  } catch (error) {
    spinner.fail(chalk.red("Failed to create brand"));
    throw error;
  }
}

async function createNewProject(): Promise<void> {
  const brands = BrandManager.listBrands();

  if (brands.length === 0) {
    console.log(chalk.yellow("No brands available. Let's create one first.\n"));
    await createNewBrand();
    return createNewProject();
  }

  console.log(chalk.blue.bold("\n--- Create New Project ---\n"));

  const answers = await inquirer.prompt([
    {
      type: "input",
      name: "name",
      message: "Project name:",
      validate: (input) => input.length > 0 || "Project name is required",
    },
    {
      type: "input",
      name: "description",
      message: "Project description (optional):",
    },
    {
      type: "list",
      name: "brandId",
      message: "Select brand for this project:",
      choices: brands.map((b) => ({
        name: `${b.name} ${chalk.gray(`(${b.id})`)}`,
        value: b.id,
      })),
    },
  ]);

  const spinner = ora("Creating project...").start();

  try {
    const project = BrandManager.createProject({
      name: answers.name,
      description: answers.description || undefined,
      brandId: answers.brandId,
    });

    BrandManager.setActiveProject(project.id);

    spinner.succeed(chalk.green(`Project "${project.name}" created and set as active!`));
    console.log(chalk.gray(`ID: ${project.id}\n`));

    const { launch } = await inquirer.prompt([
      {
        type: "confirm",
        name: "launch",
        message: "Launch Remotion Studio now?",
        default: true,
      },
    ]);

    if (launch) {
      await launchStudio();
    }
  } catch (error) {
    spinner.fail(chalk.red("Failed to create project"));
    console.error(error);
  }
}

async function selectProject(): Promise<void> {
  const projects = BrandManager.listProjects();

  if (projects.length === 0) {
    console.log(chalk.yellow("No projects found. Create one first."));
    return;
  }

  const { projectId } = await inquirer.prompt([
    {
      type: "list",
      name: "projectId",
      message: "Select a project:",
      choices: projects.map((p) => {
        const brand = BrandManager.getBrand(p.brandId);
        return {
          name: `${p.name} - ${brand?.name || "Unknown Brand"} ${chalk.gray(`(${p.status})`)}`,
          value: p.id,
        };
      }),
    },
  ]);

  BrandManager.setActiveProject(projectId);
  const project = BrandManager.getProject(projectId);
  console.log(chalk.green(`\nActive project set to: ${project?.name}`));

  const { launch } = await inquirer.prompt([
    {
      type: "confirm",
      name: "launch",
      message: "Launch Remotion Studio?",
      default: true,
    },
  ]);

  if (launch) {
    await launchStudio();
  }
}

async function editBrand(brand: Brand): Promise<void> {
  const { field } = await inquirer.prompt([
    {
      type: "list",
      name: "field",
      message: "What would you like to edit?",
      choices: [
        { name: "Name", value: "name" },
        { name: "Description", value: "description" },
        { name: "Colors", value: "colors" },
        { name: "Typography", value: "typography" },
        { name: "Cancel", value: "cancel" },
      ],
    },
  ]);

  if (field === "cancel") return;

  if (field === "name") {
    const { name } = await inquirer.prompt([
      {
        type: "input",
        name: "name",
        message: "New brand name:",
        default: brand.name,
      },
    ]);
    BrandManager.updateBrand(brand.id, { name });
    console.log(chalk.green("Brand name updated!"));
  } else if (field === "description") {
    const { description } = await inquirer.prompt([
      {
        type: "input",
        name: "description",
        message: "New description:",
        default: brand.description,
      },
    ]);
    BrandManager.updateBrand(brand.id, { description });
    console.log(chalk.green("Brand description updated!"));
  } else if (field === "colors") {
    const colorAnswers = await inquirer.prompt([
      {
        type: "input",
        name: "primary",
        message: "Primary color:",
        default: brand.colors.primary,
      },
      {
        type: "input",
        name: "secondary",
        message: "Secondary color:",
        default: brand.colors.secondary,
      },
      {
        type: "input",
        name: "accent",
        message: "Accent color:",
        default: brand.colors.accent,
      },
    ]);
    BrandManager.updateBrand(brand.id, {
      colors: { ...brand.colors, ...colorAnswers },
    });
    console.log(chalk.green("Brand colors updated!"));
  } else if (field === "typography") {
    const fontAnswers = await inquirer.prompt([
      {
        type: "input",
        name: "primaryFont",
        message: "Primary font:",
        default: brand.typography.primaryFont,
      },
      {
        type: "input",
        name: "secondaryFont",
        message: "Secondary font:",
        default: brand.typography.secondaryFont,
      },
    ]);
    BrandManager.updateBrand(brand.id, {
      typography: { ...brand.typography, ...fontAnswers },
    });
    console.log(chalk.green("Brand typography updated!"));
  }
}

async function manageBrands(): Promise<void> {
  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "Brand management:",
      choices: [
        { name: "List all brands", value: "list" },
        { name: "Create new brand", value: "create" },
        { name: "Edit brand", value: "edit" },
        { name: "Delete brand", value: "delete" },
        { name: "Back", value: "back" },
      ],
    },
  ]);

  if (action === "list") {
    const brands = BrandManager.listBrands();
    brands.forEach((b, i) => {
      console.log(`${i + 1}. ${b.name} (${b.id})`);
    });
  } else if (action === "create") {
    await createNewBrand();
  } else if (action === "edit") {
    const brands = BrandManager.listBrands();
    if (brands.length === 0) {
      console.log(chalk.yellow("No brands to edit."));
      return;
    }
    const { brandId } = await inquirer.prompt([
      {
        type: "list",
        name: "brandId",
        message: "Select brand to edit:",
        choices: brands.map((b) => ({ name: b.name, value: b.id })),
      },
    ]);
    const brand = BrandManager.getBrand(brandId);
    if (brand) await editBrand(brand);
  } else if (action === "delete") {
    const brands = BrandManager.listBrands();
    if (brands.length === 0) {
      console.log(chalk.yellow("No brands to delete."));
      return;
    }
    const { brandId } = await inquirer.prompt([
      {
        type: "list",
        name: "brandId",
        message: "Select brand to delete:",
        choices: brands.map((b) => ({ name: b.name, value: b.id })),
      },
    ]);
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: "Are you sure?",
        default: false,
      },
    ]);
    if (confirm) {
      BrandManager.deleteBrand(brandId);
      console.log(chalk.green("Brand deleted."));
    }
  }
}

async function launchStudio(): Promise<void> {
  const activeProject = BrandManager.getActiveProject();
  const activeBrand = activeProject ? BrandManager.getBrand(activeProject.brandId) : null;

  if (!activeProject || !activeBrand) {
    console.log(chalk.yellow("No active project. Please select or create one first."));
    await selectProject();
    return;
  }

  // Export brand config for use in Remotion
  BrandManager.exportBrandConfig(activeBrand.id);

  console.log(chalk.blue.bold("\nLaunching Remotion Studio..."));
  console.log(chalk.gray(`Project: ${activeProject.name}`));
  console.log(chalk.gray(`Brand: ${activeBrand.name}\n`));

  // Launch remotion studio
  const { spawn } = await import("child_process");
  const studio = spawn("npx", ["remotion", "studio"], {
    stdio: "inherit",
    shell: true,
  });

  studio.on("error", (error) => {
    console.error(chalk.red("Failed to start Remotion Studio:"), error);
  });
}

// Parse command line arguments
program.parse();
