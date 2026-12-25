/* First start only: tools list + users. After that, change everything in Control Room
   (TOOL OPTIONS = tools, USERS = people). "salt" must match the Excel's LIC_SALT (do not change). */
export const SEED_TOOLS = { tools: [
  { name: 'Rate Extract Excel V43.0.7', file: 'Rate_Extract_Excel_V43.0.7.xlsm', status: 'live', icon: 'RATE', tags: 'PCOMM · NDB', src: 'RETH',
    desc: 'Reads T_Table, Irate, S_Table and Orate from PCOMM for one market and OPS table.', salt: 'AK|NGE|RETH|RATE|V43.0.7' }
] };

/* users from Blended DRG (MSID + PC NAME). SEED_VER: change it and every user here that is missing is added once (nobody is removed). */
export const SEED_VER = 'rate-2';
export const SEED_USERS = { users: [
  {"msid": "klal10", "name": "KANHIYA LAL", "id": "001162585", "pcname": "LHTU05CG82603SW", "role": "Employee", "active": true},
  {"msid": "b107", "name": "BHARTI", "id": "2103712", "pcname": "LHTU05CG4210NNR", "role": "Employee", "active": true},
  {"msid": "stomar9", "name": "SUNITAA TOMAR", "id": "1815001", "pcname": "LHTU05CG14629V0", "role": "Employee", "active": true},
  {"msid": "srawat8", "name": "SHIVANI RAWAT", "id": "2057881", "pcname": "LHTU05CG50822MJ", "role": "Employee", "active": true},
  {"msid": "syadav75", "name": "SANDEEP YADAV", "id": "001224875", "pcname": "LHTU05CG4302CJH", "role": "Employee", "active": true},
  {"msid": "skumar31", "name": "SUBHASH KUMAR", "id": "834998", "pcname": "LHTU05CG2122T1P", "role": "Employee", "active": true}
] };
