import { ContactFormData } from "../schemas/contactSchemas";

export async function sendContactForm(data:ContactFormData): Promise<{success: boolean; message:string}>{
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-contact-data/send`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    if (!response.ok) {
    throw new Error('Error al enviar el formulario');
  }

  return await response.json()
}