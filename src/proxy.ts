import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

/**
 * Roteamento de idiomas: português na raiz ("/") e inglês em "/en".
 * O endereço antigo "/pt" mudou de vez para "/", então o redirecionamento é
 * permanente (308): assim o Google transfere o que já sabia de "/pt" para "/".
 */
export default function proxy(request: NextRequest) {
  const response = intl(request);
  const { pathname } = request.nextUrl;
  const location = response.headers.get("location");
  const isDefaultPrefix = pathname === `/${routing.defaultLocale}` || pathname.startsWith(`/${routing.defaultLocale}/`);

  if (location && response.status === 307 && isDefaultPrefix) {
    const permanent = NextResponse.redirect(location, 308);
    response.headers.forEach((value, key) => {
      if (key.toLowerCase() === "set-cookie") permanent.headers.append(key, value);
    });
    return permanent;
  }
  return response;
}

export const config = {
  // Tudo, exceto /api, /_next, /_vercel, a imagem de prévia e arquivos com extensão
  // (favicon.ico, curriculo.pdf...). Ponto literal precisa de duas barras na string:
  // com uma só ela vira ".", que casa com qualquer caractere, e o proxy só rodava em "/".
  matcher: "/((?!api|trpc|_next|_vercel|.*opengraph-image|.*\\..*).*)",
};
