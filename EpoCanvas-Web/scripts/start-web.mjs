if(process.env.ECCP_PRODUCT_PROFILE==='production') throw Error('BLOCKED_BY_R29: Web is isolated only.');
process.env.ECCP_STANDALONE_WEB='1';
process.argv=[process.execPath,'test-server.mjs','--port',process.env.PORT||'4174','--static','build/web'];
await import('../build/runtime/test-server.mjs');
