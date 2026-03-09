/**
 * Remotion Configuration File
 * Full configuration with all available settings for Remotion Studio
 * Documentation: https://www.remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

// ============================================
// STUDIO SETTINGS
// ============================================

// Set the HTTP port for Remotion Studio (default: auto-detect)
Config.setStudioPort(3000);

// Set the port for Webpack bundle hosting (default: auto-detect)
// Config.setRendererPort(3001);

// Control whether browser auto-launches when starting Studio (default: true)
Config.setShouldOpenBrowser(true);

// Configure maximum timeline tracks displayed in Studio (default: 15)
// This doesn't affect video output, only the preview display
Config.setMaxTimelineTracks(20);

// Toggle keyboard shortcuts in Studio (default: true)
Config.setKeyboardShortcutsEnabled(true);

// Set number of shared audio tags for autoplay support (default: 0)
Config.setNumberOfSharedAudioTags(5);

// Enable polling for hot reload - IMPROVES STABILITY
Config.setWebpackPollingInMilliseconds(1000);

// Set delay before showing buffering UI (default: 300ms)
Config.setBufferStateDelayInMilliseconds(300);

// Play sound when render completes
Config.setBeepOnFinish(true);

// Enable AI features in Studio (default: true)
// Config.setAskAIEnabled(true);

// ============================================
// RENDERING OUTPUT SETTINGS
// ============================================

// Choose video codec: h264, h265, vp8, vp9, prores, mp3, wav, aac
Config.setCodec("h264");

// Set FFmpeg pixel format (default: yuv420p)
Config.setPixelFormat("yuv420p");

// Frame format for videos: jpeg (default), png, none
Config.setVideoImageFormat("jpeg");

// Still image format: png (default), jpeg, pdf, webp
Config.setStillImageFormat("png");

// JPEG quality 0-100 (default: 80)
Config.setJpegQuality(90);

// Constant Rate Factor for quality/size tradeoff (codec dependent)
Config.setCrf(18);

// Video bitrate (e.g., '1M', '5M')
// Config.setVideoBitrate('5M');

// Audio bitrate (e.g., '128K', '320K')
Config.setAudioBitrate("192K");

// Set audio codec (codec-dependent options)
Config.setAudioCodec("aac");

// Upscale output by factor (default: 1)
Config.setScale(1);

// Parallel rendering instances (default: half CPU threads)
// Config.setConcurrency(4);

// Disable audio in output (default: false)
Config.setMuted(false);

// Add silent audio track if video has no audio (default: false)
Config.setEnforceAudioTrack(true);

// ============================================
// OUTPUT CONTROL
// ============================================

// Allow overwriting existing output files (default: true)
Config.setOverwriteOutput(true);

// Output as image sequence instead of video
// Config.setImageSequence(true);

// Custom naming pattern for image sequences
// Config.setImageSequencePattern('frame_[frame]_custom.[ext]');

// ============================================
// BROWSER & SECURITY SETTINGS
// ============================================

// Specify Chrome/Chromium executable path
// Config.setBrowserExecutable('/path/to/chrome');

// Disable CORS and web security features (use with caution)
// Config.setChromiumDisableWebSecurity(true);

// Ignore SSL certificate errors
// Config.setChromiumIgnoreCertificateErrors(true);

// Run browser in headless mode (default: true)
Config.setChromiumHeadlessMode(true);

// Enable Chrome's multi-process mode on Linux
// Config.setChromiumMultiProcessOnLinux(true);

// ============================================
// PERFORMANCE & ADVANCED
// ============================================

// Enable Webpack caching (default: true)
// Config.setCachingEnabled(true);

// Frame timeout duration in ms (increased for stability)
Config.setDelayRenderTimeoutInMilliseconds(120000);

// Disable concurrent frame rendering (default: false)
// Config.setDisallowParallelEncoding(true);

// ============================================
// CODEC-SPECIFIC SETTINGS
// ============================================

// ProRes profile: 4444-xq, 4444, hq, standard, light, proxy
// Config.setProResProfile('hq');

// H264 compression preset
// Config.setX264Preset('medium');

// ============================================
// LOGGING & DEBUGGING
// ============================================

// CLI verbosity: error, warn, info (default), verbose
Config.setLevel("info");

// Static assets directory (default: public)
Config.setPublicDir("public");

// Entry point for compositions
Config.setEntryPoint("src/index.ts");
