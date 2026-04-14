import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const users = [
  { full_name: 'Girindra', username: 'giri_wiboe', email: 'giri@circle.com', bio: 'Full-stack developer | Coffee addict ☕' },
  { full_name: 'Fakhri Muz', username: 'f_muz', email: 'fakhri@circle.com', bio: 'UI/UX Designer 🎨 | Minimalist' },
  { full_name: 'Iif Wibu', username: 'iif_2a', email: 'iif@circle.com', bio: 'Backend engineer | Open source enthusiast' },
  { full_name: 'Marteen', username: 'marteen', email: 'martin@circle.com', bio: 'Machine Learning engineer | Data nerd 🤖' },
  { full_name: 'Fadhlan', email: 'king@circle.com', username: 'king_fad', bio: 'Startup founder | Building things that matter' },
  { full_name: 'Ray Abdul Jabar', username: 'ray_aj', email: 'ray@circle.com', bio: 'Product Manager | Dog lover 🐶' },
  { full_name: 'Fajar Ramadhan', username: 'fajar_ram', email: 'fajar@circle.com', bio: 'Mobile developer | Flutter & React Native' },
  { full_name: 'Citra Lestari', username: 'citra_les', email: 'citra@circle.com', bio: 'Content creator | Tech writer ✍️' },
  { full_name: 'Hendra Gunawan', username: 'hendra_g', email: 'hendra@circle.com', bio: 'DevOps engineer | Cloud & infra 🚀' },
  { full_name: 'Maya Sari', username: 'maya_sari', email: 'maya@circle.com', bio: 'Frontend developer | React enthusiast ⚛️' },
]

const threadsByUser: Record<string, string[]> = {
  giri_wiboe: [
    'Galon abis, gue lagi yg ganti. Classic. 😭',
    'Guys jangan lupa piket ya hari ini! 😅',
    'Setelah 3 tahun jadi developer, hal yang paling sering saya pelajari ulang adalah CSS flexbox. Kenapa ya?? 😅',
    'SEMALEM YANG YANG TIDURNYA NGOROK SIAPA YA?!',
    'Stack favorit saya sekarang: Next.js + Prisma + PostgreSQL + Tailwind. Produktivitas naik 2x lipat!',
  ],
  f_muz: [
    'Design system itu bukan tentang bikin komponen yang cantik, tapi tentang konsistensi yang scalable. 🎨',
    'Pernah nggak kalian revisi design sampai 10x karena "kurang feel"? Hari ini itu terjadi lagi. 😩',
    'Giri gapunya hati, DASAR!!!!!!',
    'Figma update lagi fiturnya! Variable dan component yang makin powerful bikin workflow makin smooth. ✨',
    'Reminder: white space bukan ruang yang terbuang. White space adalah bagian dari desain itu sendiri.',
  ],
  iif_2a: [
    'PostgreSQL vs MySQL? Untuk project baru di 2024, saya selalu pilih Postgres. Fiturnya jauh lebih kaya.',
    'ngoding? sebat dulu gasih 😎',
    'REST vs GraphQL itu bukan soal mana yang lebih baik, tapi soal mana yang tepat untuk use case kamu.',
    'Yang minat rokok ilegal asli Jambi japri gue.',
    'Jangan lupa rate limiting di API kalian ya! Ini sering banget dilupain pas development, padahal penting banget di production.',
  ],
  marteen: [
    'Setelah training model 6 jam, akurasinya malah turun. Overfitting strikes again. Back to the drawing board. 📉',
    'LLM bukan solusi untuk semua masalah. Kadang decision tree yang simple jauh lebih efektif dan interpretable.',
    'Data cleaning itu 80% dari pekerjaan data scientist. Kalau ada yang bilang ML itu glamor, mereka bohong. 😂',
    'Gatau ah ngantuk, bobo cantik dulu. 😂',
    'Reminder untuk teman-teman ML: selalu split data sebelum preprocessing. Jangan sampai data leakage merusak hasil eksperimen.',
  ],
  king_fad: [
    'Lets go gaes mabar roblox kita',
    'KINGGGGGGG INII, TUNDUK KELEAN SMUA',
    'Lesson learned: jangan build fitur yang belum ada yang minta. Build yang paling banyak dibutuhkan user sekarang.',
    'Rekrut orang yang lebih pintar dari kamu di bidangnya. Ego harus dikesampingkan kalau mau startup tumbuh.',
    'Revenue first, funding later. Bootstrapping mengajarkan kamu untuk efisien dan fokus pada hal yang benar-benar penting.',
  ],
  ray_aj: [
    'Mohon maaf ya ges kalo gua ada salah',
    'Mas Giri JAHAT 😭',
    'OKR yang baik itu spesifik, terukur, dan challenging. Bukan sekadar list pekerjaan yang dibungkus jadi goal.',
    'Baru present roadmap Q2 ke stakeholders. Pertanyaan pertama mereka: "kenapa fitur X belum ada?" 😅 Classic.',
    'User feedback itu harus didengar, tapi tidak semua harus diimplementasi. Tugas PM adalah filter yang mana yang penting.',
  ],
  fajar_ram: [
    'Flutter 3 sekarang sudah sangat mature. Untuk app yang butuh satu codebase di semua platform, ini pilihan terbaik. 🦋',
    'Performa React Native sekarang jauh lebih baik sejak ada new architecture. JSI benar-benar game changer.',
    'Push notification di mobile itu tricky banget. iOS permission model vs Android model itu beda banget flow-nya.',
    'Offline-first approach di mobile app itu bukan bonus, itu keharusan. Koneksi internet di Indonesia tidak selalu stabil.',
    'Baru rilis update app ke Play Store dan App Store sekaligus. Review process Apple masih yang paling lama dan paling strict.',
  ],
  citra_les: [
    'Nulis artikel teknikal itu skill yang underrated banget di dunia tech. Bisa jelaskan hal kompleks dengan simpel itu valuable.',
    'Kalau mau mulai ngeblog tentang tech, mulai dari hal yang kamu pelajari hari ini. Tidak perlu jadi expert dulu.',
    'Konten yang paling banyak dapat engagement itu bukan yang paling panjang, tapi yang paling relevan sama masalah pembaca.',
    'Baru publish tulisan tentang cara kerja JWT. Ternyata banyak developer yang masih bingung bedanya authentication dan authorization.',
    'Konsistensi itu kunci. Lebih baik nulis 1 artikel per minggu secara konsisten daripada 10 artikel sebulan terus berhenti.',
  ],
  hendra_g: [
    'Kubernetes itu powerful, tapi jangan pakai kalau aplikasimu belum butuh. Complexity yang datang bersamanya itu nyata. ☸️',
    'Baru setup monitoring stack dengan Grafana + Prometheus. Sekarang bisa lihat anomali sebelum user komplain. 🔍',
    'Zero downtime deployment bukan cuma mimpi. Blue-green deployment + proper health check bisa achieve itu.',
    'Biaya cloud bisa bengkak tanpa disadari. Audit resource setiap bulan itu wajib, bukan opsional.',
    'Terraform untuk infrastructure as code itu wajib kalau tim kamu sudah lebih dari 3 orang. Reproducibility is everything.',
  ],
  maya_sari: [
    'React Server Components itu paradigma baru yang butuh waktu untuk benar-benar dipahami. Tapi begitu paham, powerful banget! ⚛️',
    'Belajar TypeScript itu investasi terbaik yang saya lakukan tahun lalu. Bugs yang ketangkep di compile time itu menyelamatkan banyak waktu.',
    'CSS Grid vs Flexbox? Keduanya punya use case masing-masing. Grid untuk layout, Flex untuk alignment. Stop debating, start building.',
    'Accessibility itu bukan fitur tambahan, itu tanggung jawab. Mulai dari hal kecil: alt text, semantic HTML, keyboard navigation.',
    'Baru migrasi codebase dari JavaScript ke TypeScript. Prosesnya memakan waktu 2 minggu, tapi developer experience-nya jauh lebih baik.',
  ],
  alifwibu199: [
    'Aku wibu, aku ga pernah mandi, aku bangga 😊',
    'Aku wibu, aku ga pernah mandi, aku bangga 😊',
    'Aku wibu 😊',
    'Aku wibu 😊',
  ],
}

async function main() {
  console.log('🌱 Seeding started...')

  const hashedPassword = await bcrypt.hash('password123', 10)
  const createdUsers: any[] = []

  // Buat users
  for (const userData of users) {
    const user = await prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword,
      }
    })
    createdUsers.push(user)
    console.log(`✅ User created: @${user.username}`)
  }

  // Buat threads per user
  for (const user of createdUsers) {
    const contents = threadsByUser[user.username]
    for (const content of contents) {
      await prisma.thread.create({
        data: {
          content,
          created_by: user.id,
        }
      })
    }
    console.log(`📝 5 threads created for @${user.username}`)
  }

  console.log('✅ Seeding completed! 10 users, 50 threads.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })