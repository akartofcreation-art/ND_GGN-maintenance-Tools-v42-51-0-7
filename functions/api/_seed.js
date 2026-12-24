/* First start only: tools list + users. After that, change everything in Control Room
   (TOOL OPTIONS = tools, USERS = people). "salt" must match the Excel's LIC_SALT (do not change). */
export const SEED_TOOLS = { tools: [
  { name: 'Rate Extract Excel V43.0.7', file: 'Rate_Extract_Excel_V43.0.7.xlsm', status: 'live', icon: 'RATE', tags: 'PCOMM · NDB', src: 'RETH',
    desc: 'Reads T_Table, Irate, S_Table and Orate from PCOMM for one market and OPS table.', salt: 'AK|NGE|RETH|RATE|V43.0.7' }
] };
/* users from Blended DRG (MSID + PC NAME). SEED_VER: change it and every user here that is missing is added once (nobody is removed). */
export const SEED_VER = 'rate-2';
export const SEED_USERS = { users: [
  {"msid": "aranja14", "name": "AKSHAY RANJAN", "id": "001328467", "pcname": "LHTU05CG2122RJJ", "role": "Admin", "active": true},
  {"msid": "ksing49", "name": "KSING49", "id": "", "pcname": "LHTU05CG5383LLH", "role": "Employee", "active": true},
  {"msid": "nkumar14", "name": "NKUMAR14", "id": "", "pcname": "LHTU05CG2124Q5H", "role": "Employee", "active": true},
  {"msid": "rkathaya", "name": "RKATHAYA", "id": "", "pcname": "LHTU05CG2123GVR", "role": "Employee", "active": true},
  {"msid": "drana10", "name": "DRANA10", "id": "", "pcname": "LHTU05CG62635NB", "role": "Employee", "active": true},
  {"msid": "k1014", "name": "K1014", "id": "", "pcname": "LHTU05CG516181C", "role": "Employee", "active": true},
  {"msid": "sshukla9", "name": "SSHUKLA9", "id": "", "pcname": "LHTU05CG5361K75", "role": "Employee", "active": true},
  {"msid": "skuma448", "name": "SKUMA448", "id": "", "pcname": "LHTU05CG5160HZB", "role": "Employee", "active": true},
  {"msid": "d1028", "name": "D1028", "id": "", "pcname": "LHTU05CG3463RG3", "role": "Employee", "active": true},
  {"msid": "pkar1", "name": "PKAR1", "id": "", "pcname": "LHTU05CG2121XVC", "role": "Employee", "active": true},
  {"msid": "smishr84", "name": "SMISHR84", "id": "", "pcname": "LHTU05CG50822P8", "role": "Employee", "active": true},
  {"msid": "avarshn4", "name": "AVARSHN4", "id": "", "pcname": "LHTU05CG2124Q9S", "role": "Employee", "active": true},
  {"msid": "nrastog3", "name": "NRASTOG3", "id": "", "pcname": "LHTU05CG1463VL0", "role": "Employee", "active": true},
  {"msid": "wkhan15", "name": "WKHAN15", "id": "", "pcname": "LHTU05CG1463Y2F", "role": "Employee", "active": true},
  {"msid": "ssing942", "name": "SSING942", "id": "", "pcname": "LHTU05CG146BX8Z", "role": "Employee", "active": true},
  {"msid": "nsoni16", "name": "NSONI16", "id": "", "pcname": "LHTU05CG5524VL7", "role": "Employee", "active": true},
  {"msid": "abhati37", "name": "ABHATI37", "id": "", "pcname": "LHTU05CG2122NJ4", "role": "Employee", "active": true},
  {"msid": "v206", "name": "V206", "id": "", "pcname": "LHTU05CG2122Q6Z", "role": "Employee", "active": true},
  {"msid": "s568", "name": "S568", "id": "", "pcname": "LHTU05CG2122VGB", "role": "Employee", "active": true},
  {"msid": "nchauh28", "name": "NCHAUH28", "id": "", "pcname": "LHTU05CG2122RKD", "role": "Employee", "active": true},
  {"msid": "nmalik16", "name": "NMALIK16", "id": "", "pcname": "LHTU05CG2122S8V", "role": "Employee", "active": true},
  {"msid": "psahai2", "name": "PSAHAI2", "id": "", "pcname": "LHTU05CG2122ST0", "role": "Employee", "active": true},
  {"msid": "a506", "name": "A506", "id": "", "pcname": "LHTU05CG2122Q9L", "role": "Employee", "active": true},
  {"msid": "mtakhelc", "name": "MTAKHELC", "id": "", "pcname": "LHTU05CG1461G97", "role": "Employee", "active": true},
  {"msid": "lsingh60", "name": "LSINGH60", "id": "", "pcname": "LHTU05CG2123819", "role": "Employee", "active": true},
  {"msid": "mkaur77", "name": "MKAUR77", "id": "", "pcname": "LHTU05CG2123PXG", "role": "Employee", "active": true},
  {"msid": "schau139", "name": "SCHAU139", "id": "", "pcname": "LHTU05CG1463V7K", "role": "Employee", "active": true},
  {"msid": "schau140", "name": "SCHAU140", "id": "", "pcname": "LHTU05CG61153C6", "role": "Employee", "active": true},
  {"msid": "jsing298", "name": "JSING298", "id": "", "pcname": "LHTU05CG1463YSR", "role": "Employee", "active": true},
  {"msid": "ysaini3", "name": "YSAINI3", "id": "", "pcname": "LHTU05CG2124VWQ", "role": "Employee", "active": true},
  {"msid": "j93", "name": "J93", "id": "", "pcname": "LHTU05CG21235FY", "role": "Employee", "active": true},
  {"msid": "rnirwan", "name": "RNIRWAN", "id": "", "pcname": "LHTU05CG2124C7K", "role": "Employee", "active": true},
  {"msid": "karunima", "name": "KARUNIMA", "id": "", "pcname": "LHTU05CG5160H4L", "role": "Employee", "active": true},
  {"msid": "p1046", "name": "P1046", "id": "", "pcname": "LHTU05CG2122VCC", "role": "Employee", "active": true},
  {"msid": "klal10", "name": "KANHIYA LAL", "id": "001162585", "pcname": "5CG82603SW", "op": "KAL", "pr": "NOIDA · CCT LOAD", "ml": "kanhiya.lal@optum.com", "role": "Employee", "active": true},
  {"msid": "b107", "name": "BHARTI", "id": "2103712", "pcname": "5CG4210NNR", "op": "BL$", "pr": "GGN · CCT LOAD", "ml": "bharti8@optum.com", "role": "Employee", "active": true},
  {"msid": "stomar9", "name": "SUNITAA TOMAR", "id": "1815001", "pcname": "5CG14629V0", "op": "67C", "pr": "NOIDA · CCT LOAD", "ml": "Sunitaa_tomar@optum.com", "role": "Employee", "active": true},
  {"msid": "srawat8", "name": "SHIVANI RAWAT", "id": "2057881", "pcname": "5CG50822MJ", "op": "ER7", "pr": "NOIDA · CCT LOAD", "ml": "shivani_rawat@optum.com", "role": "Employee", "active": true},
  {"msid": "syadav75", "name": "SANDEEP YADAV", "id": "001224875", "pcname": "5CG4302CJH", "op": "YA5", "pr": "NOIDA · CCT AUDIT", "ml": "yadav_sandeep@optum.com", "role": "Employee", "active": true},
  {"msid": "skumar31", "name": "SUBHASH KUMAR", "id": "834998", "pcname": "5CG2122T1P", "op": "SBH", "pr": "NOIDA · CCT AUDIT", "ml": "subhash_kumar@optum.com", "role": "Employee", "active": true}
] };
