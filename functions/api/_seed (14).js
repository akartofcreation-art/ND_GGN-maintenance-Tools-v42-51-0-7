/* First start only: tools list + users. After that, change everything in Control Room
   (TOOL OPTIONS = tools, USERS = people). "salt" must match the Excel's LIC_SALT (do not change). */
export const SEED_TOOLS = { tools: [
  { name: 'Rate Extract Excel V43.0.7', file: 'Rate_Extract_Excel_V43.0.7.xlsm', status: 'live', icon: 'RATE', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'Reads T_Table, Irate, S_Table and Orate from PCOMM for one market and OPS table.', salt: 'AK|NGE|RETH|RATE|V43.0.7' },
  { name: 'UBH E Screen Load V42.0.7', file: 'UBH_E_Screen_Load_V42.0.7.xlsm', status: 'live', icon: 'UBH', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'Reads the active UBH contracts of one MPIN and TIN, then terms the old lines and adds the new ones on the E screen.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 3 V44.0.7', file: 'Maintenance_Tool_3_V44.0.7.xlsm', status: 'soon', icon: 'T3', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 4 V45.0.7', file: 'Maintenance_Tool_4_V45.0.7.xlsm', status: 'soon', icon: 'T4', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 5 V46.0.7', file: 'Maintenance_Tool_5_V46.0.7.xlsm', status: 'soon', icon: 'T5', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 6 V47.0.7', file: 'Maintenance_Tool_6_V47.0.7.xlsm', status: 'soon', icon: 'T6', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 7 V48.0.7', file: 'Maintenance_Tool_7_V48.0.7.xlsm', status: 'soon', icon: 'T7', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 8 V49.0.7', file: 'Maintenance_Tool_8_V49.0.7.xlsm', status: 'soon', icon: 'T8', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 9 V50.0.7', file: 'Maintenance_Tool_9_V50.0.7.xlsm', status: 'soon', icon: 'T9', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' },
  { name: 'Maintenance Tool 10 V51.0.7', file: 'Maintenance_Tool_10_V51.0.7.xlsm', status: 'soon', icon: 'T10', add: true, tags: 'PCOMM · NDB', src: 'NMT',
    desc: 'This tool is being prepared.', salt: 'AK|NGE|NOIDA|CRYSTAL' }
] };

/* users from Blended DRG (MSID + PC NAME). SEED_VER: change it and every user here that is missing is added once (nobody is removed). */
export const SEED_VER = 'noida-1';
export const SEED_USERS = { users: [
  {"msid": "aranja14", "name": "AKSHAY", "id": "001328467", "pcname": "", "role": "Admin", "active": true},
  {"msid": "klal10", "name": "KANHIYA LAL", "id": "001162585", "pcname": "LHTU05CG82603SW", "role": "Employee", "active": true},
  {"msid": "b107", "name": "BHARTI", "id": "2103712", "pcname": "LHTU05CG4210NNR", "role": "Employee", "active": true},
  {"msid": "stomar9", "name": "SUNITAA TOMAR", "id": "1815001", "pcname": "LHTU05CG14629V0", "role": "Employee", "active": true},
  {"msid": "srawat8", "name": "SHIVANI RAWAT", "id": "2057881", "pcname": "LHTU05CG50822MJ", "role": "Employee", "active": true},
  {"msid": "syadav75", "name": "SANDEEP YADAV", "id": "001224875", "pcname": "LHTU05CG4302CJH", "role": "Employee", "active": true},
  {"msid": "skumar31", "name": "SUBHASH KUMAR", "id": "834998", "pcname": "LHTU05CG2122T1P", "role": "Employee", "active": true}
] };
