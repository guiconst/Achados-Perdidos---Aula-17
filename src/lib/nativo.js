import { Capacitor } from '@capacitor/core'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { LocalNotifications } from '@capacitor/local-notifications'

// Reduz a imagem para ~800px e JPEG 70% (base64 menor = salva mais rápido)
function reduzir(dataUrl, max = 800) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const escala = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = img.width * escala
      c.height = img.height * escala
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      resolve(c.toDataURL('image/jpeg', 0.7))
    }
    img.src = dataUrl
  })
}

// No celular usa a câmera nativa (Capacitor). No navegador, abre o seletor de arquivo.
export async function pegarFoto() {
  if (Capacitor.isNativePlatform()) {
    try {
      const f = await Camera.getPhoto({
        quality: 70,
        width: 800,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      })
      return f.dataUrl
    } catch {
      return null // usuário cancelou
    }
  }
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.capture = 'environment'
    input.onchange = () => {
      const arq = input.files?.[0]
      if (!arq) return resolve(null)
      const r = new FileReader()
      r.onload = () => reduzir(r.result).then(resolve)
      r.readAsDataURL(arq)
    }
    input.oncancel = () => resolve(null)
    input.click()
  })
}

// Notificação local (só funciona no app instalado; no navegador é ignorada)
export async function notificar(titulo, corpo) {
  if (!Capacitor.isNativePlatform()) return false
  try {
    let perm = await LocalNotifications.checkPermissions()
    if (perm.display !== 'granted') perm = await LocalNotifications.requestPermissions()
    if (perm.display !== 'granted') return false
    await LocalNotifications.schedule({
      notifications: [{ id: Math.floor(Math.random() * 2147483000), title: titulo, body: corpo }],
    })
    return true
  } catch {
    return false
  }
}
