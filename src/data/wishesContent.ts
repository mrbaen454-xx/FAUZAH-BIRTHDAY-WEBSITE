import type { WishesContent } from '../types/wish'

export const WISHES_CONTENT: WishesContent = {
  eyebrow: 'BEBERAPA HARAPAN UNTUKMU',
  headingPrefix: 'Segala Hal Indah yang',
  headingAccent: 'Abang Harapkan Untukmu',
  supportingText:
    'Di hari istimewamu ini, ada begitu banyak hal indah yang Abang doakan untukmu. Semoga hidup selalu menemukan jalannya untuk menghadirkan kebahagiaan, cinta, dan alasan tak berujung untuk tersenyum.',
  wishes: [
    {
      id: 'wish-01',
      number: '01',
      category: 'KESEHATAN & KEBAHAGIAAN',
      title: 'Selalu Sehat & Bahagia',
      message:
        'Abang berharap Jah selalu diberikan kesehatan, kebahagiaan, dan ketenangan dalam menjalani setiap hari. Semoga Jah selalu punya alasan untuk tersenyum, bahkan di hari-hari yang terasa berat.',
    },
    {
      id: 'wish-02',
      number: '02',
      category: 'IMPIANMU',
      title: 'Semoga Semua Impianmu Terwujud',
      message:
        'Semoga semua impian dan hal-hal yang selama ini Jah perjuangkan perlahan bisa menjadi kenyataan. Jangan pernah berhenti percaya sama diri sendiri, karena Abang tahu Jah punya kemampuan untuk meraih banyak hal indah.',
    },
    {
      id: 'wish-03',
      number: '03',
      category: 'PERJALANANMU',
      title: 'Perjalanan Indah di Depan',
      message:
        'Semoga setiap langkah yang Jah ambil selalu diberikan kemudahan. Kalau suatu saat perjalanan terasa sulit, semoga Jah selalu diberikan kekuatan untuk melewatinya dan tidak pernah kehilangan semangat untuk terus melangkah.',
    },
    {
      id: 'wish-04',
      number: '04',
      category: 'KETENANGAN HATI',
      title: 'Semoga Hatimu Selalu Tenang',
      message:
        'Abang berharap Jah selalu diberikan ketenangan hati. Semoga hal-hal yang membuat Jah khawatir perlahan menemukan jawabannya, dan Jah nggak perlu terlalu keras sama diri sendiri. Jah juga berhak beristirahat dan menikmati kebahagiaan.',
    },
    {
      id: 'wish-05',
      number: '05',
      category: 'DIKELILINGI CINTA',
      title: 'Selalu Dikelilingi Cinta',
      message:
        'Semoga Jah selalu dikelilingi orang-orang yang tulus menyayangi, menghargai, dan mendukung Jah. Semoga Jah selalu merasa cukup, dicintai, dan nggak pernah meragukan betapa berharganya diri Jah.',
    },
    {
      id: 'wish-06',
      number: '06',
      category: 'CERITA KITA',
      title: 'Lebih Banyak Momen Indah Bersama',
      message:
        'Dan untuk kita, Abang berharap semoga masih ada banyak kesempatan untuk menciptakan kenangan indah bersama. Semoga kita bisa terus belajar memahami satu sama lain, saling menghargai, dan menjadi lebih baik dalam menjalani hubungan ini.',
    },
  ],
} as const
