const configuredWhatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.trim()

export const whatsappNumber = (configuredWhatsappNumber || '18036668448').replace(/\D/g, '')
