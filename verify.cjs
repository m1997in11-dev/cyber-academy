const fs=require('node:fs'), assert=require('node:assert/strict');
const load=async f=>import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync(f)).toString('base64'));
(async()=>{const {lessons}=await load('lessons.js'),{professional}=await load('professional.js');const all=[...lessons,...professional];assert.equal(lessons.length,60);assert.equal(professional.length,40);assert.equal(new Set(all.map(x=>x.id)).size,100);let n=0;for(const x of all){assert(x.title&&x.pages.length&&x.quiz.length);for(const p of x.pages)assert(typeof p[0]==='string'&&typeof p[1]==='string');for(const [q,o,i] of x.quiz){assert(typeof q==='string'&&o.length>=2&&Number.isInteger(i)&&i>=0&&i<o.length);n++;}}assert.equal(n,618);const app=JSON.parse(fs.readFileSync('app.json')).expo,pkg=JSON.parse(fs.readFileSync('package.json')),eas=JSON.parse(fs.readFileSync('eas.json'));assert.equal(app.version,pkg.version);assert.equal(eas.build.preview.android.buildType,'apk');assert.equal(eas.build.production.android.buildType,'app-bundle');const {proLabs,result}=await load('proLabs.js');assert.equal(proLabs.length,40);for(const lab of proLabs.slice(10)){const v=lab[2].map(()=>true);assert.equal(result(lab[3],v,null),lab[3].slice(5));for(let i=0;i<v.length;i++){const partial=v.map((x,j)=>i!==j);assert(result(lab[3],partial,null).includes('INCOMPLETE'));}}
const ranges=[['SecurityVisual.js',19,30],['WebVisual.js',31,40],['InfraVisual.js',41,50],['DefenseVisual.js',51,60],['ProVisual.js',101,140]];
for(const [file,start,end] of ranges){const src=fs.readFileSync(file,'utf8');for(let id=start;id<=end;id++)assert(new RegExp('id\\s*===\\s*'+id+'\\b').test(src),file+' missing workshop '+id);assert(src.includes('id>='+start+'&&id<='+end),file+' missing route');}
const network=fs.readFileSync('NetworkInteractive.js','utf8');for(let id=1;id<=9;id++)assert(new RegExp('id==='+id+'\\b').test(network),'Missing network '+id);
const linux=fs.readFileSync('LinuxVisual.js','utf8');assert(linux.includes('id<=12&&')&&linux.includes('id===13&&<><PermissionPractice/><Permissions/></>')&&linux.includes('id>=10&&id<=18'));for(let id=14;id<=18;id++)assert(linux.includes('id==='+id+'&&'));
const router=fs.readFileSync('LessonVisual.js','utf8');for(const [file,start,end] of ranges){assert(router.includes('id>='+start+'&&id<='+end),file+' missing reader route');}assert(router.includes('<NetworkInteractive')&&router.includes('<LinuxVisual'));

const proSource=fs.readFileSync('ProVisual.js','utf8');
const evidenceBlock=proSource.split('const evidenceCases={')[1].split('function EvidenceChallenge')[0];
const evidenceIds=[...evidenceBlock.matchAll(/^\s*(\d+):/gm)].map(m=>Number(m[1]));
assert.deepEqual(evidenceIds.sort((a,b)=>a-b),Array.from({length:40},(_,i)=>101+i));
assert(proSource.includes('<EvidenceChallenge key=')&&proSource.includes('<MissionReview key='));
assert(proSource.includes('AsyncStorage.getItem(key)')&&proSource.includes('AsyncStorage.setItem(key,value)'));
assert(linux.includes('<CodeStepper key={id} python={id===18}/>'));
for(const name of ['GatewayPractice','RiskPractice','HttpPractice','OwnershipPractice','PacketPractice','RouterPractice','SocPractice','IncidentPractice','CiaPractice','FinalPractice']){assert(router.includes('function '+name+'('),name+' missing definition');assert(router.includes('<'+name),name+' missing route');}
console.log('V142 static checks: 40 evidence IDs, report persistence wiring, Bash/Python and 10 priority simulator routes');


const addedRoutes=[
 ['NetworkInteractive.js',1,['DataJourney','SubnetPractice','SwitchPractice','ArpJourney','SubnetPractice','DhcpJourney','DnsJourney','PortJourney','TransportJourney']],
 ['SecurityVisual.js',19,['BookingProtectionPractice','RiskTreatmentPractice','AssessmentJourney','OsintEvidencePractice','ScanReadingPractice','FindingReviewPractice','WebLayersPractice','ApiGatePractice','CryptoConceptPractice','IdentityJourney','DefenseLayersPractice','SecurityCapstonePractice']],
 ['WebVisual.js',31,['HttpMessagePractice','SqlBoundaryPractice','XssContextPractice','CsrfJourneyPractice','ObjectPolicyPractice','UploadSafetyPractice','FileBoundaryPractice','OutboundPolicyPractice','CommandBoundaryPractice','WebCapstonePractice']],
 ['InfraVisual.js',41,['PacketLayersPractice','ArpDefensePractice','WifiDefensePractice','DhcpDnsDefensePractice','VlanDefensePractice','VpnTunnelPractice','SshDefensePractice','ContainerDefensePractice','CloudPolicyPractice','InfrastructureCapstonePractice']],
 ['DefenseVisual.js',51,['EvidenceIntegrityPractice','StorageRecoveryPractice','MemoryInspectionPractice','StaticMalwarePractice','LogCorrelationPractice','ThreatIntelPractice','IncidentDecisionPractice','DfirTimelinePractice','ZeroTrustPractice','IntegratedLearningPractice']]
];
for(const [file,start,names] of addedRoutes){const src=fs.readFileSync(file,'utf8'),route=src.slice(src.lastIndexOf('export default function'));for(const [i,name] of names.entries()){assert(src.includes('function '+name+'('),file+' missing '+name);assert(route.includes('<'+name),file+' missing export route '+name);assert(route.includes('id==='+ (start+i)),file+' missing lesson '+(start+i));}}
for(const name of ['FileTreePractice','PermissionPractice','PackagePractice','ProcessPractice','ServerPractice','BashPractice','PythonPractice','CommandBreakdown']){assert(linux.includes('function '+name+'('));assert(linux.slice(linux.lastIndexOf('export default function')).includes('<'+name));}
console.log('Additional learning components: static definition and export coverage only');

console.log('Static workshop coverage: 100 units (not runtime tests)');

console.log('40 labs verified, 30 new gate simulations');console.log('100 units, '+n+' questions, build profiles OK');})().catch(e=>{console.error(e);process.exitCode=1});
