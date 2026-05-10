export const siteConfig = {
  name: "ALMI Limp",
  shortDescription: "Limpeza de Estofados",
  whatsapp: {
    number: "5511999999999",
    display: "(11) 99999-9999",
  },
  email: "usuario@exemplo.com.br",
  address: {
    display: "Rua Ficticia, 123 - Bairro Inexistente, Cidade/UF",
    mapsUrl: "https://maps.google.com/?q=Rua+Ficticia+123+Cidade+UF",
  },
  social: {
    instagram: "https://instagram.com/perfilficticio",
    facebook: "https://facebook.com/perfilficticio",
  },
} as const

export function createWhatsAppLink(message: string) {
  const encodedMessage = encodeURIComponent(message)

  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodedMessage}`
}
