import { NextRequest, NextResponse } from 'next/server';
export function middleware(req: NextRequest) {
  const p=req.nextUrl.pathname;
  const blocked=/^\/(accounts|cart|orders|inventory|stock|api)(\/|$)|^\/products\/(create|edit)(\/|$)|^\/blogs\/(create|import|[^/]+\/edit)(\/|$)/.test(p);
  if(blocked||!['GET','HEAD'].includes(req.method)) return new NextResponse('Fonction réservée au site de production. Aperçu TEST en consultation seule.',{status:403,headers:{'Content-Type':'text/plain; charset=utf-8','X-Robots-Tag':'noindex, nofollow'}});
  const res=NextResponse.next();res.headers.set('X-Robots-Tag','noindex, nofollow');return res;
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
