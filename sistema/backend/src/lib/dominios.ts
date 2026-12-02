/**
 * Domínios corporativos oficiais da Mobiltec.
 *
 * FONTE CANÔNICA — todas as verificações de domínio devem importar deste módulo.
 * Se novos domínios forem adicionados, atualizar apenas este arquivo.
 */

export const DOMINIOS_MOBILTEC = ['mobiltec.com.br', 'mobiltec.com']

/**
 * Verifica se um e-mail pertence a um domínio oficial da Mobiltec.
 * Aceita subdomínios (ex: `corp.mobiltec.com.br`).
 */
export function ehDominioOficial(email: string): boolean {
  const dominio = email.split('@')[1]?.toLowerCase()
  if (!dominio) return false
  return DOMINIOS_MOBILTEC.some(d => dominio === d || dominio.endsWith(`.${d}`))
}

/**
 * Raiz do domínio de uma empresa: "tns.com.br" e "tns.com" viram "tns" (D533).
 * A mesma empresa costuma ter os dois, e o convite de colaborador recusava o
 * .com quando o ambiente tinha sido criado com o .com.br (e vice-versa).
 */
export function raizDoDominio(dominio: string): string {
  return dominio.trim().toLowerCase().replace(/\.com(\.br)?$/, '')
}

/** O e-mail é da mesma empresa? Aceita .com e .com.br do mesmo nome */
export function mesmoDominioEmpresa(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false
  return raizDoDominio(a) === raizDoDominio(b)
}

/** Como dizer o domínio aceito na mensagem: "@tns.com.br ou @tns.com" */
export function dominiosAceitos(dominio: string): string {
  const raiz = raizDoDominio(dominio)
  if (raiz === dominio.trim().toLowerCase()) return `@${dominio}`
  return `@${raiz}.com.br ou @${raiz}.com`
}
