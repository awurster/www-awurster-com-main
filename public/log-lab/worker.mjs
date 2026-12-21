import {parse,MAX_BYTES} from './core.mjs?v=0.2.1';
self.onmessage=async e=>{try{const {file,format}=e.data;if(file.size>MAX_BYTES)throw Error('File exceeds 20 MB');const rows=parse(await file.text(),format);self.postMessage({rows});}catch(err){self.postMessage({error:err.message});}};
