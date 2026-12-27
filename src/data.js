/** Dados totalmente sintéticos para demonstração visual. */
export const systems=[
{id:'ERP-PRD',name:'ERP Central',environment:'Produção',version:'S/4HANA 2022',availability:99.94,cpu:62,jobs:3,status:'Operacional',instance:'ASCS + 2 app servers'},
{id:'BW-PRD',name:'Business Warehouse',environment:'Produção',version:'BW/4HANA 2.0',availability:99.81,cpu:78,jobs:7,status:'Atenção',instance:'ASCS + 3 app servers'},
{id:'PO-PRD',name:'Process Orchestration',environment:'Produção',version:'PO 7.5',availability:99.98,cpu:41,jobs:1,status:'Operacional',instance:'Single stack'},
{id:'SOL-QAS',name:'Solution Manager',environment:'Qualidade',version:'SolMan 7.2',availability:99.72,cpu:55,jobs:2,status:'Operacional',instance:'ABAP + Java'},
{id:'ERP-QAS',name:'ERP Qualidade',environment:'Qualidade',version:'S/4HANA 2022',availability:99.89,cpu:48,jobs:0,status:'Operacional',instance:'ASCS + 2 app servers'},
{id:'BW-QAS',name:'BW Qualidade',environment:'Qualidade',version:'BW/4HANA 2.0',availability:98.93,cpu:86,jobs:12,status:'Crítico',instance:'ASCS + 2 app servers'},
{id:'ERP-DEV',name:'ERP Desenvolvimento',environment:'Desenvolvimento',version:'S/4HANA 2022',availability:99.61,cpu:33,jobs:4,status:'Operacional',instance:'ASCS + 1 app server'},
{id:'PI-DEV',name:'Integration Suite Lab',environment:'Desenvolvimento',version:'PI 7.5',availability:99.97,cpu:22,jobs:0,status:'Operacional',instance:'Dual stack'},
{id:'BODS-QAS',name:'Data Services QA',environment:'Qualidade',version:'BODS 4.3',availability:99.54,cpu:67,jobs:5,status:'Atenção',instance:'Job server + CMS'}];
export const alerts=[
{id:'EVT-2601',time:'00:14',system:'BW-QAS',severity:'Crítico',title:'Fila de jobs acima do limite',detail:'12 jobs pendentes — limite ilustrativo: 10.'},
{id:'EVT-2602',time:'00:18',system:'BW-PRD',severity:'Atenção',title:'Utilização de CPU elevada',detail:'CPU simulada em 78%; faixa de atenção ilustrativa a partir de 75%.'},
{id:'EVT-2603',time:'00:22',system:'ERP-PRD',severity:'Informativo',title:'Health check concluído',detail:'Verificações sintéticas sem falha neste cenário de demonstração.'},
{id:'EVT-2604',time:'Ontem',system:'BODS-QAS',severity:'Atenção',title:'Registro histórico de recuperação',detail:'Evento histórico inteiramente fictício; disponibilidade atual de 99,54%.'}];
export const trends={24:[99.83,99.86,99.84,99.91,99.89,99.92,99.90,99.87,99.93,99.91,99.95,99.92,99.94,99.90,99.93,99.96,99.91,99.94,99.95,99.92,99.97,99.94,99.96,99.94],7:[99.72,99.79,99.85,99.81,99.88,99.91,99.94]};
export function filterSystems(list,{environment='all',query=''}={}){const q=query.trim().toLocaleLowerCase('pt-BR');return list.filter(s=>(environment==='all'||s.environment===environment)&&(!q||`${s.id} ${s.name} ${s.version} ${s.environment}`.toLocaleLowerCase('pt-BR').includes(q)));}
export function getMetrics(list){if(!list.length)return{count:0,availability:null,avgCpu:null,alerts:0,critical:0};return{count:list.length,availability:list.reduce((a,s)=>a+s.availability,0)/list.length,avgCpu:list.reduce((a,s)=>a+s.cpu,0)/list.length,alerts:list.filter(s=>s.status!=='Operacional').length,critical:list.filter(s=>s.status==='Crítico').length};}
export function getTrend(period){return trends[period]||trends[24];}
