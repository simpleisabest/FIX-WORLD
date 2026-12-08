// Compose the second editorial batch from its parts so each guide stays readable
// on its own and a bad file cannot take the whole list down silently.

import type { BlogPost } from "./blog.ts";
import { batch2aPosts } from "./blog-batch2a.ts";
import { macPrinterPpdMissing } from "./guides/mac-printer-ppd-missing.ts";
import { routerChangePrinterOffline } from "./guides/router-change-printer-offline.ts";
import { scanPdfKoreanOcr } from "./guides/scan-pdf-korean-ocr.ts";
import { windowsPrintSpoolerStuck } from "./guides/windows-print-spooler-stuck.ts";
import { wifiConnectedNoInternet } from "./guides/wifi-connected-no-internet.ts";
import { bluetoothEarbudsOneSideSilent } from "./guides/bluetooth-earbuds-one-side-silent.ts";
import { printerOfflineSpoolerFix } from "./guides/printer-offline-spooler-fix.ts";

export const batch2Posts: BlogPost[] = [
  ...batch2aPosts,
  macPrinterPpdMissing,
  windowsPrintSpoolerStuck,
  scanPdfKoreanOcr,
  routerChangePrinterOffline,
  wifiConnectedNoInternet,
  bluetoothEarbudsOneSideSilent,
  printerOfflineSpoolerFix
];
