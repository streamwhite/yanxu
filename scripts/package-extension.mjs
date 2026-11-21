import { spawnSync } from "node:child_process";
import { copyFile, mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.join(fileURLToPath(new URL(".", import.meta.url)), "..");
const BUILD_DIR = path.join(ROOT_DIR, ".output/chrome-mv3");
const OUTPUT_DIR = path.join(ROOT_DIR, "release");
const ZIP_BINARY = "zip";

export const SKIPPED_PATTERNS = ["*.map", ".DS_Store"];

async function readManifestVersion() {
	const manifest = JSON.parse(await readFile(path.join(BUILD_DIR, "manifest.json"), "utf8"));
	if (typeof manifest.version !== "string" || manifest.version.length === 0) {
		throw new Error(".output/chrome-mv3/manifest.json is missing a version");
	}
	return manifest.version;
}

/** License files required when distributing the packaged extension. */
const ROOT_DOC_ENTRIES = ["LICENSE", "NOTICE"];

function runZip(args, cwd) {
	const result = spawnSync(ZIP_BINARY, args, { cwd, stdio: "inherit" });
	if (result.error) {
		throw new Error(`failed to run ${ZIP_BINARY}: ${result.error.message}`);
	}
	if (result.status !== 0) {
		throw new Error(`${ZIP_BINARY} exited with status ${String(result.status)}`);
	}
}

function createZip(archivePath) {
	runZip(["-r", "-X", "-q", archivePath, ".", "-x", ...SKIPPED_PATTERNS], BUILD_DIR);
}

function addRootDocs(archivePath) {
	runZip(["-j", "-X", "-q", archivePath, ...ROOT_DOC_ENTRIES], ROOT_DIR);
}

async function main() {
	const version = await readManifestVersion();
	await mkdir(OUTPUT_DIR, { recursive: true });

	const chromeArchive = path.join(OUTPUT_DIR, `yanxu-chrome-${version}.zip`);
	const edgeArchive = path.join(OUTPUT_DIR, `yanxu-edge-${version}.zip`);

	await rm(chromeArchive, { force: true });
	await rm(edgeArchive, { force: true });

	createZip(chromeArchive);
	addRootDocs(chromeArchive);
	await copyFile(chromeArchive, edgeArchive);

	console.info(`[package] ${path.relative(ROOT_DIR, chromeArchive)}`);
	console.info(`[package] ${path.relative(ROOT_DIR, edgeArchive)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	void main().catch((error) => {
		console.error(`[package] ${error instanceof Error ? error.message : String(error)}`);
		process.exit(1);
	});
}
