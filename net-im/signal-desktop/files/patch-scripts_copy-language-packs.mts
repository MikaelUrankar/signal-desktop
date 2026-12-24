--- scripts/copy-language-packs.mts.orig	2026-04-30 14:51:33 UTC
+++ scripts/copy-language-packs.mts
@@ -34,6 +34,7 @@ export async function afterPack({ appOutDir, packager,
       'Resources'
     );
   } else if (
+    electronPlatformName === 'freebsd' ||
     electronPlatformName === 'linux' ||
     electronPlatformName === 'win32'
   ) {
