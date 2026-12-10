// Catálogo da SER Mobilidade Elétrica (scooters e bikes da New E-Bike).
// Fichas copiadas das artes do Instagram (canvas "SER Mobilidade Elétrica — Posts Feed" e criativos/mobilidade-tank).
// Antes de mudar um número, conferir com o manual e o panfleto do fornecedor.
import type { ImageMetadata } from 'astro';
import tank from '../assets/mobilidade/tank.png';
import b3 from '../assets/mobilidade/b3.webp';
import t1 from '../assets/mobilidade/t1.webp';
import chopper from '../assets/mobilidade/chopper.webp';
import cappuccino from '../assets/mobilidade/cappuccino.webp';
import premium from '../assets/mobilidade/premium.webp';
import urbana from '../assets/mobilidade/urbana.webp';
import jsl from '../assets/mobilidade/jsl.webp';

export interface Modelo {
  id: string;
  nome: string;
  tipo: 'Scooter' | 'Bicicleta';
  frase: string;
  descricao: string;
  foto: ImageMetadata;
  fotoAlt: string;
  specs: { valor: string; unidade: string; rotulo: string }[];
  cores: { nome: string; hex: string }[];
}

const motor = (w: number) => ({ valor: String(w), unidade: 'W', rotulo: 'Motor' });
const velocidade = (rotulo = 'Vel. máxima') => ({ valor: '32', unidade: 'km/h', rotulo });

export const MODELOS: Modelo[] = [
  {
    id: 'tank', nome: 'TANK', tipo: 'Scooter', frase: 'Forte como o nome.',
    descricao: 'Bateria de grafeno 60V, com cestinha, encosto e alarme.',
    foto: tank, fotoAlt: 'Scooter elétrica TANK cinza com cestinha e encosto',
    specs: [motor(800), { valor: '70', unidade: 'km', rotulo: 'Autonomia' }, velocidade(), { valor: '200', unidade: 'kg', rotulo: 'Carga máxima' }],
    cores: [{ nome: 'Cinza', hex: '#9A9DA3' }, { nome: 'Preta', hex: '#141414' }],
  },
  {
    id: 'b3', nome: 'B3', tipo: 'Scooter', frase: 'Até 95 km numa única carga.',
    descricao: 'Bateria de grafeno 60V e baú. Feita para quem roda o dia inteiro.',
    foto: b3, fotoAlt: 'Scooter elétrica B3 grafite com baú',
    specs: [motor(1000), { valor: '95', unidade: 'km', rotulo: 'Autonomia' }, velocidade(), { valor: '6–7', unidade: 'h', rotulo: 'Recarga' }],
    cores: [],
  },
  {
    id: 'cappuccino', nome: 'Cappuccino', tipo: 'Scooter', frase: 'Charme retrô.',
    descricao: 'Bateria de lítio 60V 20Ah, painel NFC, alarme e recarga em cerca de 6 horas.',
    foto: cappuccino, fotoAlt: 'Scooter elétrica Cappuccino branca, estilo retrô',
    specs: [motor(1000), { valor: '60–80', unidade: 'km', rotulo: 'Autonomia' }, velocidade(), { valor: '180', unidade: 'kg', rotulo: 'Carga máxima' }],
    cores: [{ nome: 'Vermelha', hex: '#D8261F' }, { nome: 'Branca', hex: '#F2F0EA' }, { nome: 'Verde', hex: '#4E8A2E' }, { nome: 'Rosa', hex: '#F2B8C6' }],
  },
  {
    id: 'chopper', nome: 'Chopper', tipo: 'Scooter', frase: 'Estilo chopper.',
    descricao: 'Pneu largo, farol redondo, painel com cartão NFC e alarme.',
    foto: chopper, fotoAlt: 'Scooter elétrica Chopper amarela',
    specs: [motor(1000), { valor: '50', unidade: 'km', rotulo: 'Autonomia' }, velocidade(), { valor: '200', unidade: 'kg', rotulo: 'Carga máxima' }],
    cores: [{ nome: 'Branca', hex: '#F4F4F6' }, { nome: 'Preta', hex: '#141414' }, { nome: 'Azul', hex: '#1F3FA6' }, { nome: 'Vermelha', hex: '#D8261F' }, { nome: 'Amarela', hex: '#F3D21C' }],
  },
  {
    id: 'premium', nome: 'Premium', tipo: 'Scooter', frase: 'Linhas retas, conforto premium.',
    descricao: 'Motor brushless, bateria de lítio 48V 20Ah, rodas aro 14 e encosto traseiro.',
    foto: premium, fotoAlt: 'Scooter elétrica Premium prata',
    specs: [motor(1000), { valor: '35–55', unidade: 'km', rotulo: 'Autonomia' }, velocidade(), { valor: '150', unidade: 'kg', rotulo: 'Carga máxima' }],
    cores: [{ nome: 'Prata', hex: '#C9CCD1' }, { nome: 'Cinza', hex: '#6E7178' }, { nome: 'Preta', hex: '#141414' }, { nome: 'Branca', hex: '#F4F4F6' }],
  },
  {
    id: 'urbana', nome: 'Urbana', tipo: 'Scooter', frase: 'Prática para a cidade.',
    descricao: 'Cestinha dianteira, farol redondo com lente azul e bateria de lítio 48V 20Ah.',
    foto: urbana, fotoAlt: 'Scooter elétrica Urbana vermelha com cestinha',
    specs: [motor(1000), { valor: '48', unidade: 'V', rotulo: 'Bateria lítio' }, velocidade(), { valor: '150', unidade: 'kg', rotulo: 'Carga máxima' }],
    cores: [{ nome: 'Preta', hex: '#141414' }, { nome: 'Branca', hex: '#F4F4F6' }, { nome: 'Prata', hex: '#C9CCD1' }, { nome: 'Cinza', hex: '#6E7178' }, { nome: 'Vermelha', hex: '#B3161E' }, { nome: 'Azul', hex: '#1F4FD8' }],
  },
  {
    id: 't1', nome: 'T1', tipo: 'Scooter', frase: 'Seu dia a dia, sem gasolina.',
    descricao: 'Leve, com cestinha, painel NFC e alarme. Para o trabalho, a faculdade e as compras.',
    foto: t1, fotoAlt: 'Scooter elétrica T1 prata e verde-água com cestinha',
    specs: [motor(1000), { valor: '50', unidade: 'km', rotulo: 'Autonomia' }, velocidade(), { valor: '57,5', unidade: 'kg', rotulo: 'Peso' }],
    cores: [],
  },
  {
    id: 'jsl', nome: 'JSL', tipo: 'Bicicleta', frase: 'Estilo café racer.',
    descricao: 'Pneus largos aro 20, câmbio Shimano de 7 marchas e freio hidráulico a disco nas duas rodas.',
    foto: jsl, fotoAlt: 'Bicicleta elétrica JSL preta com banco marrom',
    specs: [motor(1000), { valor: '50', unidade: 'km', rotulo: 'Autonomia' }, velocidade('Vel. assistida'), { valor: '200', unidade: 'kg', rotulo: 'Carga máxima' }],
    cores: [],
  },
];
