/* Dermaga Harapan: the app's own campus-search fallback (server/curatedCollegeKnowledge.ts), for the browser. */
import { getRelevantOfficialPortals, getCuratedCollegeInfo, cleanMarkdownSymbols, COMMON_OFFICIAL_PORTALS } from '../server/curatedCollegeKnowledge';
(window as any).DHC = { getRelevantOfficialPortals, getCuratedCollegeInfo, cleanMarkdownSymbols, COMMON_OFFICIAL_PORTALS };
