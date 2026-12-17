// Only server credentials may be supplied to this adapter.
export function database(url, key, transport=fetch) {
  async function rest(query, method='GET', body) {
    const response=await transport(url+'/rest/v1/b16_rooms'+query,{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
    if(!response.ok)throw Error('Database request failed: '+response.status);
    return response.status===204?[]:response.json();
  }
  return {prepare(sql){return {bind(...args){return {
    async first(){if(sql!=='SELECT data,revision FROM rooms WHERE code=?')throw Error('Unsupported query');return (await rest('?code=eq.'+encodeURIComponent(args[0])+'&select=data,revision'))[0]||null},
    async run(){let rows;
      if(sql==='INSERT INTO rooms(code,data,revision,expires) VALUES(?,?,0,?)')rows=await rest('','POST',{code:args[0],data:args[1],revision:0,expires:args[2]});
      else if(sql==='UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?')rows=await rest('?code=eq.'+encodeURIComponent(args[1])+'&revision=eq.'+args[2],'PATCH',{data:args[0],revision:args[2]+1});
      else if(sql==='DELETE FROM rooms WHERE code=? AND revision=?')rows=await rest('?code=eq.'+encodeURIComponent(args[0])+'&revision=eq.'+args[1],'DELETE');
      else throw Error('Unsupported query');
      return {meta:{changes:rows.length}};
    }
  }}}}};
}
