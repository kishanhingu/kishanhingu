export async function sendContactEmail(name, email, subject, message) {
  const runtimeConfig = useRuntimeConfig()
  const serviceId = runtimeConfig.public.emailjsServiceId
  const templateId = runtimeConfig.public.emailjsTemplateId
  const publicKey = runtimeConfig.public.emailjsPublicKey
  const apiUrl = runtimeConfig.public.emailjsApiUrl

  if (!serviceId || !templateId || !publicKey || !apiUrl) {
    throw new Error('EmailJS keys are missing. Configuration required.')
  }

  return await $fetch(apiUrl, {
    method: 'POST',
    body: {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        from_name: name,
        from_email: email,
        subject: subject || 'Portfolio Contact Message',
        message: message
      }
    }
  })
}
