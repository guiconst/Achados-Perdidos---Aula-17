import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { LocalNotifications } from '@capacitor/local-notifications'

// Aula 18: ligar estas funções ao formulário de cadastro.
export async function tirarFoto() {
  const foto = await Camera.getPhoto({
    quality: 70,
    width: 800,
    resultType: CameraResultType.DataUrl,
    source: CameraSource.Camera,
  })
  return foto.dataUrl // string base64 -> coluna foto_base64
}

export async function avisarCadastro(nomeObjeto) {
  const perm = await LocalNotifications.requestPermissions()
  if (perm.display !== 'granted') return
  await LocalNotifications.schedule({
    notifications: [
      {
        id: Date.now() % 2147483647,
        title: 'Objeto cadastrado',
        body: `"${nomeObjeto}" já está no mural.`,
      },
    ],
  })
}
