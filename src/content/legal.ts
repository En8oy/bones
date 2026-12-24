/**
 * PLACEHOLDER LEGAL TEXT: generic template, NOT legal advice.
 * Company data comes from src/config/brand.ts.
 */
import { brand } from '@/config/brand';

export type LegalSection = { title: string; body: string };

const { name } = brand;
const { legalName, supportEmail } = brand.company;

export const TERMS_INTRO = `Estos Términos y Condiciones regulan el uso de ${name}, operada por ${legalName}. Al crear una cuenta o usar la aplicación aceptas estos términos.`;

export const TERMS: LegalSection[] = [
  { title: 'Uso de la aplicación', body: 'Te comprometes a usar la aplicación de forma lícita y a no interferir con su funcionamiento, seguridad o disponibilidad.' },
  { title: 'Cuenta de usuario', body: 'Eres responsable de mantener la confidencialidad de tu contraseña y de toda actividad realizada desde tu cuenta.' },
  { title: 'Contenido y disponibilidad', body: 'El contenido puede cambiar sin previo aviso. Hacemos lo posible por mantenerlo actualizado y disponible.' },
  { title: 'Propiedad intelectual', body: 'Las marcas, logotipos, textos e imágenes de la aplicación pertenecen a sus respectivos titulares.' },
  { title: 'Limitación de responsabilidad', body: 'La aplicación se ofrece "tal cual", en la medida permitida por la ley aplicable.' },
  { title: 'Modificaciones', body: 'Podemos actualizar estos términos. Los cambios entrarán en vigor al publicarse en esta sección.' },
  { title: 'Legislación aplicable', body: `Estos términos se rigen por las leyes de ${brand.legal.jurisdiction}.` },
  { title: 'Contacto', body: `Para dudas sobre estos términos escríbenos a ${supportEmail}.` },
];

export const PRIVACY_INTRO = `${legalName} es responsable del tratamiento de tus datos personales conforme a la legislación de protección de datos aplicable.`;

export const PRIVACY: LegalSection[] = [
  { title: 'Datos que recabamos', body: 'Nombre, correo electrónico, teléfono (opcional) y datos de uso de la aplicación.' },
  { title: 'Finalidades', body: 'Crear y administrar tu cuenta, personalizar tu experiencia, brindarte soporte y mejorar el servicio.' },
  { title: 'Almacenamiento', body: 'En esta versión tus datos se guardan localmente en tu dispositivo o navegador y no se comparten con terceros.' },
  { title: 'Tus derechos', body: `Puedes solicitar el acceso, rectificación, cancelación u oposición al uso de tus datos escribiendo a ${supportEmail}.` },
  { title: 'Almacenamiento local', body: 'Usamos almacenamiento local para mantener tu sesión y tus preferencias, como el tema claro u oscuro.' },
  { title: 'Cambios al aviso', body: 'Cualquier cambio a este aviso se publicará en esta sección.' },
];
