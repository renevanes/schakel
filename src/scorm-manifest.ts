/**
 * imsmanifest.xml voor het SCORM 1.2-pakket (src/scorm-core.ts). Eén onderdeel per route of eigen hoofdstuk; ze openen allemaal
 * index.html, met hun doel erachter. Geen DOM, geen node: scripts/pakket.mjs roept dit aan via scripts/scorm/manifest.ts.
 */
import { doelParameters, type Doel } from './scorm-core.ts';

export interface Onderdeel { titel: string; doel: Doel }

const xml = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const idVan = (d: Doel): string => d.soort === 'route' ? 'route-' + d.key : 'hoofdstuk-' + d.id;

export function maakManifest(o: { titel: string; versie: string; onderdelen: Onderdeel[]; bestanden: string[] }): string {
  if (!o.onderdelen.length) throw new Error('Het SCORM-pakket heeft geen onderdelen.');
  const items = o.onderdelen.map((x) =>
    `      <item identifier="${xml(idVan(x.doel))}" identifierref="schakel" isvisible="true" parameters="${xml(doelParameters(x.doel))}">\n` +
    `        <title>${xml(x.titel)}</title>\n      </item>`).join('\n');
  const files = o.bestanden.map((f) => `      <file href="${xml(f)}"/>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="schakel-${xml(o.versie)}" version="1.2"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="schakel-indeling">
    <organization identifier="schakel-indeling">
      <title>${xml(o.titel)}</title>
${items}
    </organization>
  </organizations>
  <resources>
    <resource identifier="schakel" type="webcontent" adlcp:scormtype="sco" href="index.html">
${files}
    </resource>
  </resources>
</manifest>
`;
}
