'use strict';

// Audio is already compressed. Store the original bytes in a ZIP with UTF-8 filenames.
async function speakingZip(files) {
  const crcTable = Uint32Array.from({length:256}, (_,value) => {
    for (let bit=0; bit<8; bit++) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
    return value;
  });
  const body = [], directory = [];
  const encoder = new TextEncoder();
  let offset = 0, directorySize = 0;
  const date = new Date();
  const dosDate = ((date.getFullYear()-1980) << 9) | ((date.getMonth()+1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >>> 1);
  if (files.length >= 65535) throw new Error('Too many files for one ZIP. Download individual takes.');
  for (const {path,blob} of files) {
    const name = encoder.encode(path);
    if (offset + blob.size + name.length + 30 >= 0xffffffff) throw new Error('Recordings exceed the ZIP size limit. Download individual takes.');
    let crc = 0xffffffff;
    for (const byte of new Uint8Array(await blob.arrayBuffer())) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);
    local.setUint16(4,20,true);
    local.setUint16(6,0x0800,true);
    local.setUint16(10,dosTime,true);
    local.setUint16(12,dosDate,true);
    local.setUint32(14,~crc,true);
    local.setUint32(18,blob.size,true);
    local.setUint32(22,blob.size,true);
    local.setUint16(26,name.length,true);
    body.push(local.buffer,name,blob);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0,0x02014b50,true);
    central.setUint16(4,20,true);
    new Uint8Array(central.buffer,6,26).set(new Uint8Array(local.buffer,4,26));
    central.setUint32(42,offset,true);
    directory.push(central.buffer,name);
    directorySize += central.byteLength + name.length;
    offset += local.byteLength + name.length + blob.size;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true);
  end.setUint16(10,files.length,true);
  end.setUint32(12,directorySize,true);
  end.setUint32(16,offset,true);
  return new Blob([...body,...directory,end.buffer],{type:'application/zip'});
}

function speakingAudioExtension(type) {
  return type?.split(';')[0].split('/')[1]?.replace(/^x-/,'') || 'webm';
}
