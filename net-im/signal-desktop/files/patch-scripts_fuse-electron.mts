--- scripts/fuse-electron.mts.orig	2026-04-30 14:53:08 UTC
+++ scripts/fuse-electron.mts
@@ -16,7 +16,7 @@ export async function afterPack({
     target = `${productFilename}.app`;
   } else if (electronPlatformName === 'win32') {
     target = `${productFilename}.exe`;
-  } else if (electronPlatformName === 'linux') {
+  } else if (electronPlatformName === 'linux' || electronPlatformName === 'freebsd') {
     target = (packager as LinuxPackager).executableName;
   } else {
     throw new Error(`Unsupported platform: ${electronPlatformName}`);
