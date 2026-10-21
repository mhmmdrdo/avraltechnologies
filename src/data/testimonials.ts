export interface TestimonialItem {
  testimoni: string;
  nama: string;
  jabatan: string;
  asal: string;
}

export const testimonials: TestimonialItem[] = [
  {
    testimoni:
      "Data keselamatan kerja dan laporan near miss sekarang terkumpul dalam satu sistem. Tim di lapangan bisa melapor dari HP, dan kami bisa memantau tindak lanjutnya dengan jelas.",
    nama: "Bradly Winthrop",
    jabatan: "Head Manager Safety Department",
    asal: "PT RAPP",
  },
  {
    testimoni:
      "Analisis kalimat Arab seperti akar kata, i'rab, tasrif istilahi, dan tasrif lughawi yang dulu dikerjakan manual, sekarang bisa dilakukan lewat satu sistem.",
    nama: "Alif Cahya Setiyadi",
    jabatan: "Dosen",
    asal: "Universitas Darussalam Gontor",
  },
  {
    testimoni:
      "Pencatatan NOSA dan near miss tidak lagi tersebar. Datanya rapi di sistem web dan mobile, jadi lebih mudah dipantau dan ditindaklanjuti.",
    nama: "Edy Suprayitno",
    jabatan: "Manager Safety Department",
    asal: "PT RAPP",
  },
];
