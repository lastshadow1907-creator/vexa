import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({mode})=>({
  plugins:[
    react(),
    ...(mode==='demo'?[{
      name:'vexa-local-demo',
      transformIndexHtml(html:string){
        return html.replace(/<script async[^>]+googlesyndication[^>]*><\/script>/g,'')
          .replace(/<meta name="google-adsense-account"[^>]*>/g,'');
      }
    }]:[])
  ]
}));
