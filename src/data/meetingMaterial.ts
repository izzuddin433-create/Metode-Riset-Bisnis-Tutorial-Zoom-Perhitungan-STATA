export type ScreenshotCategory =
  | 'prep'
  | 'panel'
  | 'advanced'
  | 'refinitiv';

export interface ScreenshotItem {
  id: string;
  index: number;
  filename: string;
  src: string;
  timestamp: string;
  title: string;
  category: ScreenshotCategory;
  categoryLabel: string;
  stataCommand?: string;
  summary: string;
  keyNumbers: string[];
  calculationUse: string;
}

export interface StudyModule {
  id: string;
  number: string;
  title: string;
  timestampRange: string;
  goal: string;
  plainExplanation: string;
  keyTakeaways: string[];
  formulaOrRule?: {
    label: string;
    expression: string;
    note: string;
  };
  stataCommands: {
    label: string;
    code: string;
    outputSummary: string;
  }[];
  screenshotIds: string[];
  caution?: string;
}

export interface MethodComparisonRow {
  method: string;
  stataCommand: string;
  whenToUse: string;
  keyCriteria: string;
  sessionNote: string;
}

export interface QaItem {
  id: string;
  speaker: string;
  timestamp: string;
  question: string;
  answerSummary: string;
  actionableTakeaway: string;
}

export const CATEGORY_LABELS: Record<'all' | ScreenshotCategory, string> = {
  all: 'Semua Screenshot',
  prep: 'Persiapan & Cleaning Data',
  panel: 'Panel OLS, FE, RE & Seleksi',
  advanced: 'Robust SE, GMM & 2SLS',
  refinitiv: 'Refinitiv Eikon & Tabel Riset',
};

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'ss-01',
    index: 1,
    filename: '01_excel_dataset.png',
    src: '/assets/screenshots/01_excel_dataset.png',
    timestamp: '00:18',
    title: 'Struktur Dataset Awal (Bank_Conventional.xlsx)',
    category: 'prep',
    categoryLabel: 'Persiapan & Cleaning Data',
    summary:
      'Tampilan awal file Excel milik Kelompok 5 berisi data perbankan konvensional Indonesia periode 2020–2025.',
    keyNumbers: [
      'Variabel: Ticker, Bank_Name, Year, ROA, LIR, NIAT, Total_Assets, NPL',
      'Periode: 2020–2025',
      'Total observasi di Stata: N = 230',
    ],
    calculationUse:
      'Referensi penamaan kolom persis sebelum diimpor ke Stata dan identifikasi komponen pembentuk rasio ROA (NIAT dan Total_Assets).',
  },
  {
    id: 'ss-02',
    index: 2,
    filename: '02_data_editor_red_glitch.png',
    src: '/assets/screenshots/02_data_editor_red_glitch.png',
    timestamp: '02:13',
    title: 'Data Editor Stata: Deteksi Teks/String (Warna Merah)',
    category: 'prep',
    categoryLabel: 'Persiapan & Cleaning Data',
    stataCommand: 'browse / edit',
    summary:
      'Menunjukkan kolom bertipe string (berwarna merah) pada NIAT, Total_Assets, Total_Liabilities, dan NPL akibat glitch format Excel.',
    keyNumbers: [
      'Teks Merah = String (tidak dapat dihitung)',
      'Angka Hitam = Numerik (siap diolah regresi)',
    ],
    calculationUse:
      'Wajib dicek sebelum menghitung rasio keuangan; kolom berwarna merah tidak bisa langsung dibagi atau diregresikan sebelum dikonversi ke numerik.',
  },
  {
    id: 'ss-03',
    index: 3,
    filename: '03_dofile_encode_error.png',
    src: '/assets/screenshots/03_dofile_encode_error.png',
    timestamp: '03:27',
    title: 'Do-File Setup, Encode & Error r(107) pada Year',
    category: 'prep',
    categoryLabel: 'Persiapan & Cleaning Data',
    stataCommand: 'encode Bank_Name, gen(BankId) | encode Year, gen(YearId)',
    summary:
      'Menampilkan kerangka kerja Do-File dan munculnya pesan merah r(107): not possible with numeric variable saat mencoba encode kolom Year.',
    keyNumbers: [
      'Error Code: r(107)',
      'Bank_Name -> BankId (berhasil)',
      'Year sudah numerik (tidak perlu encode)',
    ],
    calculationUse:
      'Panduan debugging cepat: jika muncul r(107), artinya variabel tersebut sudah berformat numerik dan siap langsung dipakai di xtset.',
  },
  {
    id: 'ss-04',
    index: 4,
    filename: '04_gen_roa2_winsor_code.png',
    src: '/assets/screenshots/04_gen_roa2_winsor_code.png',
    timestamp: '05:32',
    title: 'Pembentukan Rasio ROA2 & Sintaks Winsorizing',
    category: 'prep',
    categoryLabel: 'Persiapan & Cleaning Data',
    stataCommand: 'gen ROA2 = NIAT/Total_AssetsId | winsor2 ROA, cuts(1 99) replace',
    summary:
      'Menghitung ulang variabel dependen ROA2 secara manual dari NIAT dibagi Total_AssetsId dan menyiapkan sintaks winsor2 untuk memotong outlier.',
    keyNumbers: [
      'Rumus: ROA2 = NIAT / Total_AssetsId',
      'Batas Winsor: persentil 1% dan 99%',
    ],
    calculationUse:
      'Acuan sintaks pembentukan variabel rasio turunan dan teknik menormalkan distribusi ekstrem agar uji parametrik valid.',
  },
  {
    id: 'ss-05',
    index: 5,
    filename: '05_sum_roa2_detail.png',
    src: '/assets/screenshots/05_sum_roa2_detail.png',
    timestamp: '07:37',
    title: 'Statistik Deskriptif Detail ROA2 (Skewness & Persentil)',
    category: 'prep',
    categoryLabel: 'Persiapan & Cleaning Data',
    stataCommand: 'sum ROA2, d',
    summary:
      'Output summarize detail memperlihatkan selisih ekstrem antara persentil 1% dan 99% serta skewness tinggi yang menandakan adanya outlier.',
    keyNumbers: [
      'Obs = 232 | Mean = 128,646.8',
      'Std. Dev. = 477,555.6',
      '1% = -28,035.66 | 5% = -5,415.12 | 99% = 2,345,111',
      'Skewness = 6.054 | Kurtosis = 47.252',
    ],
    calculationUse:
      'Membaca persentil ekstrem, skewness, dan kurtosis untuk memutuskan variabel mana yang wajib di-winsorize atau di-logaritma.',
  },
  {
    id: 'ss-06',
    index: 6,
    filename: '06_xtset_panel_setup.png',
    src: '/assets/screenshots/06_xtset_panel_setup.png',
    timestamp: '10:08',
    title: 'Deklarasi Data Panel (xtset BankId Year)',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'xtset BankId Year',
    summary:
      'Mengunci struktur panel berdasarkan ID bank (cross-section) dan tahun (time series), menghasilkan status unbalanced panel.',
    keyNumbers: [
      'Panel variable: BankId (unbalanced)',
      'Time variable: Year, 2020 to 2025',
      'Delta: 1 unit',
    ],
    calculationUse:
      'Langkah wajib sebelum menjalankan xtreg, xttest0, xtabond2, atau xtivreg2. Status unbalanced tetap sah diregresikan selama observasi memadai.',
  },
  {
    id: 'ss-07',
    index: 7,
    filename: '07_xtreg_single_fe.png',
    src: '/assets/screenshots/07_xtreg_single_fe.png',
    timestamp: '10:31',
    title: 'Regresi Panel Sederhana Fixed Effects (Single Regression)',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'xtreg NPLId ROA2, fe',
    summary:
      'Uji hubungan tunggal ROA2 terhadap NPLId dengan Fixed Effects serta penjelasan batas kritis nilai t dan p-value (10%, 5%, 1%).',
    keyNumbers: [
      'Obs = 230 | Groups = 39',
      'R-sq within = 0.0024',
      'ROA2 Coef = -5.30e-06 | t = -0.67 | p = 0.504',
    ],
    calculationUse:
      'Contoh cara membaca koefisien, t-statistik, dan P>|t| serta mengapa model tunggal tanpa variabel kontrol kerap tidak signifikan.',
  },
  {
    id: 'ss-08',
    index: 8,
    filename: '08_logta_multiple_fe.png',
    src: '/assets/screenshots/08_logta_multiple_fe.png',
    timestamp: '13:21',
    title: 'Transformasi LogTA & Regresi Berganda Fixed Effects',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'gen LogTA = log(Total_AssetsId) | xtreg NPLId ROA2 LogTA, fe',
    summary:
      'Menyederhanakan skala Total Assets menjadi logaritma natural (LogTA) lalu memasukkannya sebagai variabel kontrol dalam model FE.',
    keyNumbers: [
      'Obs = 230 | Groups = 39',
      'R-sq within = 0.0123',
      'ROA2: Coef = 9.84e-08 | t = 0.01 | p = 0.991',
      'LogTA: Coef = 5.485 | t = 1.38 | p = 0.170',
    ],
    calculationUse:
      'Memperlihatkan efek penambahan kontrol terhadap pergeseran koefisien dan menandai bahwa di bawah FE kedua variabel belum signifikan.',
  },
  {
    id: 'ss-09',
    index: 9,
    filename: '09_xtreg_multiple_re.png',
    src: '/assets/screenshots/09_xtreg_multiple_re.png',
    timestamp: '14:08',
    title: 'Regresi Panel Berganda Random Effects (LogTA Signifikan 10%)',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'xtreg NPLId ROA2 LogTA, re',
    summary:
      'Menguji model yang sama dengan estimator Random Effects; LogTA muncul signifikan positif pada taraf kesalahan 10%.',
    keyNumbers: [
      'Obs = 230 | Groups = 39',
      'LogTA Coef = 6.530 | z = 1.76 | p = 0.079 (*)',
      '_cons = 61.281 | z = 3.38 | p = 0.001 (***)',
    ],
    calculationUse:
      'Menunjukkan bagaimana perbedaan estimator (FE vs RE) memengaruhi signifikansi (z = 1.76 > 1.65 dan p = 0.079 < 0.10).',
  },
  {
    id: 'ss-10',
    index: 10,
    filename: '10_panel_selection_theory.png',
    src: '/assets/screenshots/10_panel_selection_theory.png',
    timestamp: '16:12',
    title: 'Kerangka Teori Pemilihan Model & Uji Diagnostik (Table 2)',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    summary:
      'Referensi tabel keputusan dari artikel ilmiah: Breusch-Pagan LM, Uji Hausman, Modified Wald (heteroskedastisitas), dan Wooldridge (autokorelasi).',
    keyNumbers: [
      'BP-LM: Pooled OLS vs RE',
      'Hausman: RE vs FE',
      'Modified Wald & Wooldridge: Asumsi Klasik',
    ],
    calculationUse:
      'Peta aturan hipotesis nol (H0) untuk menentukan model terbaik secara objektif dan dapat dipertanggungjawabkan di bab metodologi.',
  },
  {
    id: 'ss-11',
    index: 11,
    filename: '11_xttest0_bp_lm.png',
    src: '/assets/screenshots/11_xttest0_bp_lm.png',
    timestamp: '18:57',
    title: 'Uji Breusch-Pagan LM (xttest0): Pooled OLS vs Random Effects',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'xtreg NPLId ROA2 LogTA, re | xttest0',
    summary:
      'Uji Lagrange Multiplier menolak H0 Var(u)=0 dengan p-value 0.0000, membuktikan terdapat efek individu antar bank sehingga RE lebih tepat daripada OLS.',
    keyNumbers: [
      'chibar2(01) = 108.42',
      'Prob > chibar2 = 0.0000 (< 0.05)',
      'Keputusan: Tolak H0 -> Pilih Random Effects',
    ],
    calculationUse:
      'Menjadi dasar angka untuk keputusan tahap 1 pemilihan model panel (Pooled OLS disingkirkan).',
  },
  {
    id: 'ss-12',
    index: 12,
    filename: '12_hausman_fe_re.png',
    src: '/assets/screenshots/12_hausman_fe_re.png',
    timestamp: '20:08',
    title: 'Uji Hausman (hausman FE RE, sigmamore): RE vs FE',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'est store FE | ... | est store RE | hausman FE RE, sigmamore',
    summary:
      'Prob > chi2 bernilai 0.4579 (> 0.05) sehingga gagal menolak H0; model paling efisien yang terpilih adalah Random Effects.',
    keyNumbers: [
      'chi2(1) = 0.55',
      'Prob > chi2 = 0.4579 (> 0.05)',
      'Keputusan: Gagal Tolak H0 -> Pilih Random Effects',
    ],
    calculationUse:
      'Penentu akhir antara Fixed Effects dan Random Effects. Pemakaian opsi sigmamore mencegah error matriks varians tidak positif definit.',
  },
  {
    id: 'ss-13',
    index: 13,
    filename: '13_corr_multicollinearity.png',
    src: '/assets/screenshots/13_corr_multicollinearity.png',
    timestamp: '22:13',
    title: 'Matriks Korelasi & Cek Multikolinearitas (corr)',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'corr NPLId ROA2 LogTA',
    summary:
      'Memeriksa korelasi berpasangan antar variabel; korelasi antar prediktor ROA2 dan LogTA berada di -0.4474 sehingga bebas multikolinearitas.',
    keyNumbers: [
      'Obs = 230',
      'corr(ROA2, LogTA) = -0.4474',
      'Ambang aman: |r| < 0.60 – 0.70',
    ],
    calculationUse:
      'Syarat lolos uji multikolinearitas sebelum melaporkan tabel korelasi (Table 2) di skripsi atau jurnal.',
  },
  {
    id: 'ss-14',
    index: 14,
    filename: '14_esttab_word_export.png',
    src: '/assets/screenshots/14_esttab_word_export.png',
    timestamp: '23:50',
    title: 'Ekspor Otomatis Tabel Regresi ke Word via esttab (.rtf)',
    category: 'panel',
    categoryLabel: 'Panel OLS, FE, RE & Seleksi',
    stataCommand: 'esttab using Table4.rtf, stats(N N_g r2_w) t star(* 0.1 ** 0.05 *** 0.01)',
    summary:
      'Hasil ekspor tabel regresi ke Table4.rtf lengkap dengan koefisien, t-statistik dalam kurung, bintang signifikansi, jumlah observasi, grup, dan R-squared within.',
    keyNumbers: [
      'ROA2 = -0.000000813 (-0.10)',
      'LogTA = 6.530* (1.76)',
      '_cons = 61.28*** (3.38) | N = 230 | N_g = 39',
    ],
    calculationUse:
      'Menghemat waktu penyusunan tabel riset tanpa menyalin manual satu per satu angka dari jendela Stata.',
  },
  {
    id: 'ss-15',
    index: 15,
    filename: '15_gmm_xtabond2_cmd.png',
    src: '/assets/screenshots/15_gmm_xtabond2_cmd.png',
    timestamp: '25:35',
    title: 'Estimasi Panel Dinamis GMM (xtabond2) — Koefisien',
    category: 'advanced',
    categoryLabel: 'Robust SE, GMM & 2SLS',
    stataCommand: 'xtabond2 NPLId L.NPLId ROA2 LogTA, gmm(L.NPLId ROA2 LogTA, collapse) ivstyle(LogTA, equation(level)) twostep',
    summary:
      'Dengan kontrol lag dependen L.NPLId melalui Two-Step System GMM, ROA2 berubah menjadi signifikan negatif pada taraf 5% (p=0.012) dan LogTA signifikan positif pada 5% (p=0.046).',
    keyNumbers: [
      'Obs = 189 | Groups = 39 | Instruments = 19',
      'L1.NPLId = 0.775*** (z = 15.07, p = 0.000)',
      'ROA2 = -4.02e-06** (z = -2.51, p = 0.012)',
      'LogTA = 2.639** (z = 2.00, p = 0.046)',
    ],
    calculationUse:
      'Membandingkan hasil regresi statis (ROA2 tidak signifikan) dengan panel dinamis GMM yang menangkap efek masa lalu variabel dependen dan endogeneitas.',
  },
  {
    id: 'ss-16',
    index: 16,
    filename: '16_gmm_xtabond2_diagnostics.png',
    src: '/assets/screenshots/16_gmm_xtabond2_diagnostics.png',
    timestamp: '26:55',
    title: 'Uji Diagnostik GMM: AR(1), AR(2), Sargan & Hansen',
    category: 'advanced',
    categoryLabel: 'Robust SE, GMM & 2SLS',
    stataCommand: 'xtabond2 ... twostep (bagian bawah output)',
    summary:
      'Memverifikasi validitas model GMM lewat empat syarat utama: AR(1) signifikan (<0.05), sedangkan AR(2), Sargan, dan Hansen harus tidak signifikan (>0.05).',
    keyNumbers: [
      'AR(1) Pr > z = 0.002 (< 0.05 ✓)',
      'AR(2) Pr > z = 0.127 (> 0.05 ✓)',
      'Sargan Prob > chi2 = 0.615 (> 0.05 ✓)',
      'Hansen Prob > chi2 = 0.492 (> 0.05 ✓)',
    ],
    calculationUse:
      'Checklist utama validitas model GMM dan pengingat aturan praktis jumlah instrumen (19) harus tetap di bawah jumlah grup (39).',
  },
  {
    id: 'ss-17',
    index: 17,
    filename: '17_robust_clustered_se.png',
    src: '/assets/screenshots/17_robust_clustered_se.png',
    timestamp: '31:01',
    title: 'Koreksi Asumsi Klasik dengan Clustered Robust Standard Errors',
    category: 'advanced',
    categoryLabel: 'Robust SE, GMM & 2SLS',
    stataCommand: 'xtreg NPLId ROA2 LogTA, re r',
    summary:
      'Menambahkan opsi , r pada Random Effects mengaktifkan Std. Err. adjusted for 39 clusters in BankId untuk meredam heteroskedastisitas dan autokorelasi.',
    keyNumbers: [
      'Clustered on: 39 clusters (BankId)',
      'ROA2 Robust z = -0.19 (p = 0.849)',
      'LogTA Robust z = 1.89 (p = 0.059 *)',
    ],
    calculationUse:
      'Menunjukkan efek penggunaan robust clustered SE: nilai koefisien tetap sama persis (6.530), tetapi standard error menyesuaikan sehingga z dan p-value berubah.',
  },
  {
    id: 'ss-18',
    index: 18,
    filename: '18_endogeneity_2sls_table9.png',
    src: '/assets/screenshots/18_endogeneity_2sls_table9.png',
    timestamp: '40:44',
    title: 'Contoh Tabel IV-2SLS pada Jurnal (GD -> ESG, Table 9)',
    category: 'advanced',
    categoryLabel: 'Robust SE, GMM & 2SLS',
    summary:
      'Menunjukkan pelaporan 2SLS dalam penelitian publikasi menggunakan dua instrumen (lagged GD dan rata-rata industri) beserta statistik uji validitas.',
    keyNumbers: [
      'First-Stage F-stat & Cragg-Donald Wald F',
      'Stock-Yogo 10% maximal IV size = 16.38 / 19.93',
      'Anderson canon. corr. LM (p = 0.000)',
      'Sargan overidentification test (p > 0.10)',
    ],
    calculationUse:
      'Template lengkap angka diagnostik yang harus muncul saat melaporkan regresi 2SLS di naskah penelitian.',
  },
  {
    id: 'ss-19',
    index: 19,
    filename: '19_xtivreg2_2sls_output.png',
    src: '/assets/screenshots/19_xtivreg2_2sls_output.png',
    timestamp: '46:06',
    title: 'Output Perhitungan 2SLS (xtivreg2) & Uji Weak Instrument',
    category: 'advanced',
    categoryLabel: 'Robust SE, GMM & 2SLS',
    stataCommand: 'xtivreg2 NPLId (ROA2 = LIRId) LogTA, fe gmm endog(ROA2)',
    summary:
      'Demonstrasi penggunaan LIRId sebagai instrumen ROA2: uji endogeneitas signifikan (p=0.0247), tetapi Cragg-Donald F hanya 0.603 (< 16.38) sehingga terdeteksi weak instrument.',
    keyNumbers: [
      'Obs = 229 | Anderson LM = 0.608 (p = 0.4357 ✗)',
      'Cragg-Donald Wald F = 0.603 (< 16.38 ✗)',
      'Endogeneity test = 5.047 (p = 0.0247)',
    ],
    calculationUse:
      'Contoh nyata cara mendeteksi instrumen yang tidak valid/lemah meskipun p-value estimasi kedua terlihat signifikan.',
  },
  {
    id: 'ss-20',
    index: 20,
    filename: '20_refinitiv_eikon_screener.png',
    src: '/assets/screenshots/20_refinitiv_eikon_screener.png',
    timestamp: '52:04',
    title: 'Refinitiv Eikon SCREENER: Filter Financials & Data Item Library',
    category: 'refinitiv',
    categoryLabel: 'Refinitiv Eikon & Tabel Riset',
    summary:
      'Alur pengambilan data keuangan/ESG otomatis di portal eikon.refinitiv.com menggunakan menu SCREENER, filter sektor & negara Indonesia, serta pemilihan series Last 10 FY.',
    keyNumbers: [
      'Filter: TRBC Sector = Financials | Country = Indonesia',
      'Time Series: Last 10 Fiscal Years (FY0 s.d. FY-9)',
      'Items: ESG Score, Total Assets, Total Liabilities',
    ],
    calculationUse:
      'Panduan navigasi langkah penarikan data mentah berskala besar tanpa input manual laporan tahunan satu per satu.',
  },
  {
    id: 'ss-21',
    index: 21,
    filename: '21_refinitiv_wide_excel.png',
    src: '/assets/screenshots/21_refinitiv_wide_excel.png',
    timestamp: '54:40',
    title: 'Format Ekspor Wide dari Refinitiv (FY0 .. FY-9) ke Panel Long',
    category: 'refinitiv',
    categoryLabel: 'Refinitiv Eikon & Tabel Riset',
    summary:
      'Hasil unduhan Excel dari Refinitiv berbentuk horizontal/wide per tahun fiskal (FY0, FY-1, ..., FY-9) yang perlu disusun ulang (reshape) ke format memanjang (long panel).',
    keyNumbers: [
      'Format mentah: Wide (1 baris = 1 bank, kolom = FY0..FY-9)',
      'Format target Stata: Long (1 baris = 1 bank-tahun)',
    ],
    calculationUse:
      'Memahami struktur transisi data dari Refinitiv ke format xtset Stata agar tahun dan ID perusahaan tidak tertukar.',
  },
  {
    id: 'ss-22',
    index: 22,
    filename: '22_paper_table_interpretation.png',
    src: '/assets/screenshots/22_paper_table_interpretation.png',
    timestamp: '56:03',
    title: 'Cara Membaca Koefisien & Hubungan Linear vs Non-Linear (Table 4)',
    category: 'refinitiv',
    categoryLabel: 'Refinitiv Eikon & Tabel Riset',
    summary:
      'Membaca hasil regresi publikasi: GD1 positif signifikan (0.353***, t=7.15), BS negatif signifikan (-0.617**, t=-2.32), dan LEV tidak signifikan (t=-0.66).',
    keyNumbers: [
      'GD1 (Linear): Coef = 0.353*** | t = 7.15',
      'BS (Board Size): Coef = -0.617** | t = -2.32',
      'LEV (Leverage): Coef = -1.056 | t = -0.66 (tdk sig)',
    ],
    calculationUse:
      'Menarik narasi arah pengaruh (positif/negatif) dan mengabaikan variabel yang tidak berbintang saat menyimpulkan hipotesis.',
  },
  {
    id: 'ss-23',
    index: 23,
    filename: '23_rsquared_interpretation.png',
    src: '/assets/screenshots/23_rsquared_interpretation.png',
    timestamp: '57:52',
    title: 'Interpretasi R-Squared & Error Tolerance (Table 3)',
    category: 'refinitiv',
    categoryLabel: 'Refinitiv Eikon & Tabel Riset',
    summary:
      'Menjelaskan arti R-sq within = 0.116: sebesar 11,6% variasi variabel dependen dijelaskan oleh model, sedangkan 88,4% sisanya dipengaruhi faktor luar model.',
    keyNumbers: [
      'R-sq (within) = 0.116 -> 11.6% explained',
      'Sisa variasi = 88.4% faktor eksternal',
      'Taraf error (α): 1% (***), 5% (**), 10% (*)',
    ],
    calculationUse:
      'Rumus cepat membaca persentase daya jelas model (R² × 100%) dan tingkat kepercayaan statistik (99%, 95%, 90%).',
  },
];

export const EXECUTIVE_POINTS = [
  {
    code: '01',
    title: 'Standar Ukuran & Kualitas Sampel',
    metric: 'Target ideal N ≥ 500 (sesi: N = 230)',
    summary:
      'Untuk riset data sekunder keuangan/perbankan, jumlah observasi kecil seperti 230 baris masih rentan kurang representatif dan memicu hasil tidak stabil. Data berstatus unbalanced panel tetap sah diolah di Stata.',
  },
  {
    code: '02',
    title: 'Kebersihan Tipe Data Sebelum Hitung',
    metric: 'Merah = String · Hitam = Numerik',
    summary:
      'Stata hanya menghitung data numerik (warna hitam). Kolom yang terbaca merah di Data Editor harus dikonversi via encode atau dibersihkan dari Excel, namun jangan men-encode kolom yang sudah angka karena memicu error r(107).',
  },
  {
    code: '03',
    title: 'Penanganan Outlier & Skala Nominal',
    metric: 'winsor2 (1%–99%) & log(Assets)',
    summary:
      'Variabel rasio ekstrem (misal ROA2 dengan skewness 6,05) dipotong ekornya memakai winsor2 cuts(1 99). Sebaliknya, nilai nominal raksasa seperti Total Aset cukup diubah ke logaritma natural (LogTA) tanpa winsorizing tambahan.',
  },
  {
    code: '04',
    title: 'Alur Baku Seleksi Model Panel',
    metric: 'xttest0 (0.0000) → Hausman (0.4579)',
    summary:
      'Penentuan model dilakukan bertahap: uji Breusch-Pagan LM (xttest0) membandingkan OLS vs Random Effects, lalu uji Hausman membandingkan RE vs Fixed Effects. Pada data latihan, model terpilih adalah Random Effects.',
  },
  {
    code: '05',
    title: 'Solusi Asumsi Klasik & Endogeneitas',
    metric: 'Robust Clustered SE · GMM · 2SLS',
    summary:
      'Jika muncul heteroskedastisitas atau autokorelasi, aktifkan opsi robust clustered (, r). Jika diduga terjadi reverse causality atau variabel terlewat, gunakan Dynamic Panel GMM (xtabond2) atau Instrumental Variable 2SLS (xtivreg2).',
  },
  {
    code: '06',
    title: 'Akuisisi Data Skala Besar & Interpretasi',
    metric: 'Refinitiv SCREENER · R² = 11.6%',
    summary:
      'Portal Refinitiv Eikon mempercepat pengumpulan seri 10 tahun sekaligus sebelum di-reshape ke panel memanjang. Dalam membaca tabel jurnal, fokus pada koefisien berbintang (*, **, ***), arah tanda (+/-), dan persentase R-squared.',
  },
];

export const WORKFLOW_STAGES = [
  {
    step: 'Tahap 1',
    title: 'Cleaning & Encoding',
    time: '00:00 – 05:30',
    command: 'import excel / encode',
    outcome: 'Pastikan seluruh variabel hitung berwarna hitam (numerik) dan bebas r(107).',
    moduleId: 'mod-1',
  },
  {
    step: 'Tahap 2',
    title: 'Transformasi & Winsor',
    time: '05:30 – 09:50',
    command: 'gen / winsor2 / log',
    outcome: 'Hitung rasio ROA2, periksa skewness dengan sum, d, dan buat LogTA.',
    moduleId: 'mod-2',
  },
  {
    step: 'Tahap 3',
    title: 'Deklarasi Panel & Regresi',
    time: '09:50 – 16:00',
    command: 'xtset / xtreg fe & re',
    outcome: 'Kunci ID bank & tahun, lalu jalankan estimasi awal Fixed & Random Effects.',
    moduleId: 'mod-3',
  },
  {
    step: 'Tahap 4',
    title: 'Seleksi & Uji Asumsi',
    time: '16:00 – 24:00',
    command: 'xttest0 / hausman / corr',
    outcome: 'Pilih model terbaik (RE), cek korelasi < 0.7, dan ekspor tabel via esttab.',
    moduleId: 'mod-4',
  },
  {
    step: 'Tahap 5',
    title: 'Robust, GMM & 2SLS',
    time: '24:00 – 49:00',
    command: 're r / xtabond2 / xtivreg2',
    outcome: 'Atasi autokorelasi/heteroskedastisitas dan uji validitas endogeneitas.',
    moduleId: 'mod-6',
  },
  {
    step: 'Tahap 6',
    title: 'Refinitiv & Baca Tabel',
    time: '49:00 – 63:52',
    command: 'SCREENER / R-sq / t-stat',
    outcome: 'Tarik data 10 tahun, reshape panel, dan terjemahkan tabel jurnal ke narasi.',
    moduleId: 'mod-8',
  },
];

export const STUDY_MODULES: StudyModule[] = [
  {
    id: 'mod-1',
    number: 'Modul 01',
    title: 'Persiapan Dataset, Do-File & Penanganan Error Tipe Data',
    timestampRange: '00:00 – 05:30',
    goal: 'Mengimpor Excel ke Stata lewat Do-File yang terstruktur dan mengatasi data bertipe teks (string).',
    plainExplanation:
      'Semua pekerjaan analisis sebaiknya ditulis di dalam Do-File agar urutan perintah tersimpan rapi dan dapat diulang kapan saja tanpa mengetik ulang di jendela Command. Saat file Excel Bank_Conventional.xlsx diimpor, beberapa kolom angka justru terbaca merah di Data Editor (bertipe string karena glitch format Excel). Stata tidak bisa menghitung kolom merah, sehingga harus dikonversi terlebih dahulu menjadi variabel numerik baru menggunakan perintah encode.',
    keyTakeaways: [
      'Selalu awali Do-File dengan clear, set more off, dan arahkan direktori kerja (cd) ke folder lokasi file Excel.',
      'Di Data Editor Stata: teks berwarna hitam = numerik (bisa dihitung), teks berwarna merah = string (tidak bisa dihitung), dan teks biru = numerik berlabel.',
      'Perintah encode dipakai untuk mengubah kolom teks seperti Bank_Name menjadi BankId.',
      'Jika kolom sudah berformat numerik (seperti Year), jangan dijalankan encode lagi karena Stata akan menolak dengan pesan merah r(107).',
    ],
    formulaOrRule: {
      label: 'Aturan Debugging Error r(107)',
      expression: 'Error: not possible with numeric variable r(107)',
      note: 'Artinya variabel target sudah bertipe angka (numerik). Lewati proses encode untuk variabel tersebut dan langsung gunakan namanya di perintah berikutnya.',
    },
    stataCommands: [
      {
        label: 'Setup Do-File & Konversi Variabel',
        code: `clear
set more off
cd "C:\\Users\\ASUS\\Downloads"
import excel Bank_Conventional.xlsx, first clear

encode Bank_Name, gen(BankId)
encode Total_Assets, gen(Total_AssetsId)
encode NPL, gen(NPLId)`,
        outputSummary:
          'Variabel teks berubah menjadi ID numerik berlabel. Kolom Year dilewati dari encode karena sudah numerik.',
      },
    ],
    screenshotIds: ['ss-01', 'ss-02', 'ss-03'],
    caution:
      'Pada data riil, kolom keuangan yang terbaca merah sebaiknya diperbaiki format angkanya langsung di Excel (Number format / Text-to-Columns) atau gunakan destring, bukan encode, karena encode mengurutkan nilai berdasarkan abjad.',
  },
  {
    id: 'mod-2',
    number: 'Modul 02',
    title: 'Perhitungan Variabel Rasio, Winsorizing & Transformasi Logaritma',
    timestampRange: '05:30 – 09:50',
    goal: 'Membentuk variabel ROA2 dan LogTA serta menormalkan distribusi data dari nilai ekstrem (outlier).',
    plainExplanation:
      'Data keuangan perusahaan sering memiliki nilai ekstrem (outlier) yang merusak distribusi normal sehingga hasil regresi uji parametrik menjadi bias. Pemateri menganalogikan kelas berisi 10 mahasiswa yang mayoritas nilainya 70–80, tetapi ada dua mahasiswa bernilai 5 dan 10 yang menarik turun rata-rata. Untuk mengatasinya, dipakai winsor2 guna memangkas ekor terendah 1% dan tertinggi 99%. Sementara itu, variabel berskala raksasa seperti Total Aset tidak perlu di-winsorize jika sudah diubah menjadi logaritma natural (LogTA).',
    keyTakeaways: [
      'Rumus pembentukan ROA manual: NIAT dibagi Total_AssetsId.',
      'Periksa sebaran statistik detail memakai sum ROA2, d untuk melihat persentil 1%, persentil 99%, Skewness, dan Kurtosis.',
      'Pada sesi ini, ROA2 mentah memiliki Skewness = 6.054 dan Kurtosis = 47.252 (sangat miring/tidak normal), dengan batas 1% = -28,035.66 dan 99% = 2,345,111.',
      'Fungsi log() mengecilkan skala nilai aset (pada output deskriptif: rata-rata 4.454 dengan simpangan baku 0.952).',
    ],
    formulaOrRule: {
      label: 'Rumus Transformasi & Pemangkasan Outlier',
      expression: 'ROA2 = NIAT / Total_AssetsId   |   LogTA = ln(Total_AssetsId)',
      note: 'Gunakan winsor2 var, cuts(1 99) replace untuk rasio bertipe persentase/angka ekstrem; gunakan log() untuk variabel ukuran perusahaan (Total Assets).',
    },
    stataCommands: [
      {
        label: 'Generate Rasio, Deskriptif Detail & Logaritma',
        code: `gen ROA2 = NIAT/Total_AssetsId
* winsor2 ROA2, cuts(1 99) replace
sum ROA2, d

gen LogTA = log(Total_AssetsId)
sum LogTA, d`,
        outputSummary:
          'ROA2 (Obs=232, Mean=128646.8, SD=477555.6, Skewness=6.054). LogTA (Obs=232, Mean=4.454, SD=0.952).',
      },
    ],
    screenshotIds: ['ss-04', 'ss-05', 'ss-08'],
  },
  {
    id: 'mod-3',
    number: 'Modul 03',
    title: 'Deklarasi Data Panel (xtset) & Estimasi Awal FE vs RE',
    timestampRange: '09:50 – 16:00',
    goal: 'Mengunci struktur data panel dan membaca perubahan signifikansi dari model tunggal ke regresi berganda.',
    plainExplanation:
      'Data panel menggabungkan lintas perusahaan (cross-section: BankId) dan lintas waktu (time-series: Year 2020–2025). Setelah dideklarasikan dengan xtset, kita menguji regresi tunggal ROA2 terhadap NPLId (Fixed Effects) yang hasilnya belum signifikan (t = -0.67, p = 0.504). Ketika variabel kontrol LogTA ditambahkan lalu diestimasi dengan Random Effects (re), LogTA menjadi signifikan positif pada taraf 10% (Coef = 6.530, z = 1.76, p = 0.079). Artinya secara indikatif, bank beraset lebih besar cenderung memiliki tingkat kredit bermasalah (NPL) lebih tinggi karena ekspansi kredit yang lebih agresif.',
    keyTakeaways: [
      'Output unbalanced panel (jumlah tahun per bank tidak seragam) tetap valid diestimasi di Stata.',
      'Batas praktis t-statistik yang dijelaskan pemateri: ≥ 1.69 (10% / *), ≥ 1.92 (5% / **), dan ≥ 2.54 (1% / ***) — atau batas standar sampel besar 1.65 / 1.96 / 2.58.',
      'Patokan paling aman dan universal adalah melihat kolom P>|t| atau P>|z|: signifikan jika ≤ 0.10 (*), ≤ 0.05 (**), atau ≤ 0.01 (***).',
      'Menambahkan variabel kontrol (LogTA) penting untuk mencegah bias akibat faktor penting yang tertinggal di error term.',
    ],
    formulaOrRule: {
      label: 'Kriteria Signifikansi Statistik',
      expression: 'Signifikan 10% (*): p ≤ 0.10  |  5% (**): p ≤ 0.05  |  1% (***): p ≤ 0.01',
      note: 'Semakin kecil taraf error (α = 1%), semakin tinggi tingkat kepercayaan hasil (99%).',
    },
    stataCommands: [
      {
        label: 'Setup Panel & Estimasi FE vs RE',
        code: `xtset BankId Year
xtreg NPLId ROA2, fe
xtreg NPLId ROA2 LogTA, fe
xtreg NPLId ROA2 LogTA, re`,
        outputSummary:
          'FE berganda: ROA2 p=0.991, LogTA p=0.170 (tidak sig). RE berganda: LogTA Coef=6.530, z=1.76, p=0.079 (*).',
      },
    ],
    screenshotIds: ['ss-06', 'ss-07', 'ss-08', 'ss-09'],
  },
  {
    id: 'mod-4',
    number: 'Modul 04',
    title: 'Seleksi Model Panel (BP-LM & Hausman), Korelasi & Ekspor Tabel',
    timestampRange: '16:00 – 24:00',
    goal: 'Memilih model panel secara objektif melalui uji statistik, mengecek multikolinearitas, dan mengekspor tabel ke Word.',
    plainExplanation:
      'Dalam penelitian empiris, kita tidak boleh memilih antara Pooled OLS, Fixed Effects, atau Random Effects secara subjektif. Pertama, jalankan Breusch-Pagan LM test (xttest0) setelah regresi RE: karena Prob > chibar2 = 0.0000 (< 0.05), terdapat efek individu antar bank sehingga Random Effects lebih unggul daripada Pooled OLS. Kedua, jalankan Uji Hausman dengan menyimpan hasil FE dan RE terlebih dahulu: karena Prob > chi2 = 0.4579 (> 0.05), kita gagal menolak H0, sehingga Random Effects terpilih dibanding Fixed Effects. Terakhir, cek matriks korelasi (corr) agar tidak ada korelasi antar prediktor di atas 0.6–0.7, lalu ekspor tabel rapi ke Word dengan esttab.',
    keyTakeaways: [
      'Uji BP-LM (xttest0): chibar2 = 108.42, p = 0.0000 (< 0.05) -> Pilih Random Effects (tolak Pooled OLS).',
      'Uji Hausman (sigmamore): chi2 = 0.55, p = 0.4579 (> 0.05) -> Pilih Random Effects (gagal tolak H0 perbedaan tidak sistematis).',
      'Korelasi ROA2 dan LogTA tercatat -0.4474 (di bawah batas 0.6–0.7) sehingga aman dari multikolinearitas.',
      'Paket estout/esttab langsung mencetak koefisien, t-stat dalam tanda kurung, bintang signifikansi, N, jumlah grup, dan R-squared ke file .rtf Word.',
    ],
    formulaOrRule: {
      label: 'Keputusan Uji Seleksi Model',
      expression: 'xttest0 p < 0.05 ⇒ RE > OLS   |   Hausman p > 0.05 ⇒ RE > FE',
      note: 'Jika Hausman p < 0.05, maka Fixed Effects (FE) yang harus dipilih karena perbedaan koefisien antara FE dan RE bersifat sistematis.',
    },
    stataCommands: [
      {
        label: 'Uji BP-LM, Hausman, Korelasi & Ekspor Word',
        code: `xtreg NPLId ROA2 LogTA, fe
est store FE

xtreg NPLId ROA2 LogTA, re
est store RE
xttest0

hausman FE RE, sigmamore
corr NPLId ROA2 LogTA

eststo: xtreg NPLId ROA2 LogTA, re
esttab using Table4.rtf, stats(N N_g r2_w) t star(* 0.1 ** 0.05 *** 0.01) replace`,
        outputSummary:
          'xttest0 p=0.0000; Hausman p=0.4579; corr(ROA2,LogTA)=-0.4474; Table4.rtf terbentuk rapi.',
      },
    ],
    screenshotIds: ['ss-10', 'ss-11', 'ss-12', 'ss-13', 'ss-14'],
  },
  {
    id: 'mod-5',
    number: 'Modul 05',
    title: 'Uji Asumsi Klasik Panel, Instalasi Paket & Robust Clustered SE',
    timestampRange: '29:45 – 34:30',
    goal: 'Mengatasi pelanggaran heteroskedastisitas dan autokorelasi tanpa mengubah nilai koefisien regresi.',
    plainExplanation:
      'Data keuangan sangat sering melanggar asumsi klasik homoskedastisitas dan bebas autokorelasi. Untuk mengujinya di Stata dibutuhkan paket tambahan xttest3 (Modified Wald test untuk heteroskedastisitas pada FE) dan xtserial (Wooldridge test untuk autokorelasi), yang dapat diunduh melalui ssc install. Apabila uji mendeteksi adanya heteroskedastisitas atau autokorelasi, solusi paling praktis dan diterima luas di jurnal internasional adalah menambahkan opsi , r (Clustered Robust Standard Errors).',
    keyTakeaways: [
      'Menjawab pertanyaan Firnas Shotta: perintah ssc install xttest3 dan ssc install xtserial digunakan untuk memasang command eksternal yang belum tersedia di Stata standar.',
      'Pada estimasi xtreg ..., re r, Stata menyesuaikan standard error berdasarkan 39 klaster bank (BankId).',
      'Efek opsi , r: koefisien LogTA tetap persis 6.530, tetapi standard error mengecil sehingga z naik dari 1.76 menjadi 1.89 dan p-value menguat dari 0.079 (*) menjadi 0.059 (*).',
    ],
    formulaOrRule: {
      label: 'Sintaks Koreksi Asumsi Klasik',
      expression: 'xtreg Y X1 X2, re r   (atau , fe vce(cluster BankId))',
      note: 'Robust clustered SE memperbaiki validitas standard error, nilai z/t, dan p-value saat error term berkorelasi di dalam perusahaan yang sama.',
    },
    stataCommands: [
      {
        label: 'Instalasi Paket Uji & Regresi Robust Clustered',
        code: `ssc install xttest3
ssc install xtserial

xtreg NPLId ROA2 LogTA, re r`,
        outputSummary:
          'Std. Err. adjusted for 39 clusters in BankId. LogTA: Coef=6.530, z=1.89, p=0.059 (*).',
      },
    ],
    screenshotIds: ['ss-10', 'ss-17'],
  },
  {
    id: 'mod-6',
    number: 'Modul 06',
    title: 'Panel Dinamis GMM (xtabond2) untuk Mengatasi Endogeneitas',
    timestampRange: '24:00 – 29:45',
    goal: 'Memodelkan sifat dinamis kinerja masa lalu (lag dependen) sekaligus mengoreksi endogeneitas via System GMM.',
    plainExplanation:
      'Variabel keuangan seperti NPL tahun ini sangat dipengaruhi oleh NPL tahun lalu. Selain itu, hubungan antara profitabilitas (ROA) dan risiko kredit (NPL) bisa berjalan dua arah (reverse causality). Regresi statis FE/RE mengabaikan hal ini. Dengan menggunakan Two-Step System GMM (xtabond2) yang memasukkan L.NPLId ke sisi kanan persamaan serta memakai instrumen internal berbasis lag (opsi collapse), hasil estimasi berubah jelas: ROA2 kini signifikan negatif pada taraf 5% (z = -2.51, p = 0.012) dan LogTA signifikan positif pada 5% (z = 2.00, p = 0.046).',
    keyTakeaways: [
      'L1.NPLId bernilai 0.775*** (z = 15.07, p = 0.000), membuktikan persistensi NPL antar tahun sangat kuat.',
      'ROA2 menjadi -4.02e-06** (z = -2.51, p = 0.012): bank dengan profitabilitas tinggi menekan risiko kredit bermasalah.',
      'Empat syarat diagnostik wajib GMM di output xtabond2: AR(1) < 0.05 (sesi: 0.002 ✓), AR(2) > 0.05 (sesi: 0.127 ✓), Sargan > 0.05 (sesi: 0.615 ✓), dan Hansen > 0.05 (sesi: 0.492 ✓).',
      'Waspadai instrument proliferation: jumlah instrumen (19) wajib lebih kecil dari jumlah grup perusahaan (39). Jika terlalu mepet, perketat opsi laglimits dan collapse.',
    ],
    formulaOrRule: {
      label: 'Checklist Diagnostik xtabond2',
      expression: 'AR(1) p < 0.05  ∧  AR(2) p > 0.05  ∧  Hansen p > 0.05  ∧  Instruments < Groups',
      note: 'Opsi collapse mencegah ledakan jumlah instrumen pada panel berjangka tahun pendek/menengah.',
    },
    stataCommands: [
      {
        label: 'Two-Step System GMM dengan Collapse',
        code: `xtabond2 NPLId L.NPLId ROA2 LogTA, gmm(L.NPLId ROA2 LogTA, collapse) ivstyle(LogTA, equation(level)) twostep`,
        outputSummary:
          'Obs=189, Groups=39, Instruments=19. AR(1)=0.002, AR(2)=0.127, Sargan=0.615, Hansen=0.492.',
      },
    ],
    screenshotIds: ['ss-15', 'ss-16'],
    caution:
      'Jika Hansen p-value mendekati 1.000 atau jumlah instrumen melebihi jumlah grup (misal 45 instrumen untuk 39 bank), uji Hansen kehilangan kekuatan deteksi (overfitting).',
  },
  {
    id: 'mod-7',
    number: 'Modul 07',
    title: 'Endogeneitas & Instrumental Variable 2SLS (xtivreg2)',
    timestampRange: '34:30 – 49:00',
    goal: 'Memahami syarat pemilihan instrumen eksternal pada 2SLS serta mendiagnosis instrumen lemah (weak instrument).',
    plainExplanation:
      'Endogeneitas terjadi saat error term berkorelasi dengan variabel X, biasanya akibat sebab-akibat terbalik (reverse causality, misal Gender Diversity ↔ ESG) atau variabel penting yang terlewat (omitted variable bias seperti family ownership atau kontroversi perusahaan). Pada 2SLS, kita mencari variabel instrumen (Z) yang terbukti oleh teori dan logika memengaruhi X pada tahap pertama (First-Stage), namun tidak memengaruhi Y secara langsung kecuali lewat X. Dalam demo memakai LIRId sebagai instrumen ROA2, uji endogeneitas memang signifikan (p = 0.0247), tetapi nilai Cragg-Donald Wald F hanya 0.603 (jauh di bawah ambang Stock-Yogo 16.38) sehingga instrumen tersebut dinyatakan lemah dan tidak layak dipakai.',
    keyTakeaways: [
      'Dua sumber utama endogeneitas: Reverse Causality dan Omitted Variable Bias.',
      'Pada contoh jurnal Table 9 (GD -> ESG), peneliti menggunakan 2 instrumen: lag Gender Diversity dan rata-rata industri (industry-average GD).',
      'Syarat lolos 2SLS di output xtivreg2: (1) Anderson canon. LM p < 0.05 (underidentification ditolak), (2) Cragg-Donald Wald F > nilai kritis Stock-Yogo 10% (16.38 untuk 1 instrumen), (3) Sargan p > 0.05 jika instrumen > 1.',
      'Pada demo LIRId: Anderson LM = 0.608 (p = 0.4357) dan Cragg-Donald F = 0.603, membuktikan LIRId tidak relevan sebagai instrumen ROA2.',
    ],
    formulaOrRule: {
      label: 'Syarat Validitas Instrumen 2SLS',
      expression: 'Cragg-Donald Wald F > 16.38 (Stock-Yogo 10%)   ∧   Anderson LM p < 0.05',
      note: 'Instrumen wajib punya korelasi kuat terhadap variabel endogen di First-Stage sekaligus berlandaskan literatur/jurnal terdahulu.',
    },
    stataCommands: [
      {
        label: 'Cek First-Stage & Jalankan xtivreg2',
        code: `xtreg ROA2 LIRId LogTA, re
xtivreg2 NPLId (ROA2 = LIRId) LogTA, fe gmm endog(ROA2)`,
        outputSummary:
          'Obs=229 | Anderson LM=0.608 (p=0.4357); Cragg-Donald F=0.603 (<16.38 -> weak instrument); Endogeneity p=0.0247.',
      },
    ],
    screenshotIds: ['ss-18', 'ss-19'],
  },
  {
    id: 'mod-8',
    number: 'Modul 08',
    title: 'Akuisisi Data Refinitiv Eikon & Cara Membaca Tabel Riset',
    timestampRange: '49:00 – 63:52',
    goal: 'Mengunduh data keuangan/ESG lintas tahun dari Refinitiv dan menafsirkan koefisien, t-stat, serta R-squared pada tabel jurnal.',
    plainExplanation:
      'Alih-alih menginput laporan tahunan PDF satu per satu secara manual, mahasiswa dapat memanfaatkan terminal/portal Refinitiv Eikon (atau BankFocus di kantor BI/perpustakaan kampus) melalui menu SCREENER. Pilih sektor (misal Financials) dan negara (Indonesia), lalu tarik item seperti ESG Score, Total Assets, dan Total Liabilities untuk rentang Last 10 Fiscal Years. File Excel hasil unduhan akan berbentuk melebar (wide: FY0 hingga FY-9) sehingga perlu di-reshape menjadi format memanjang (long panel) sebelum masuk Stata. Pada bagian penutup, pemateri membedah cara membaca tabel hasil regresi jurnal secara cepat dan akurat.',
    keyTakeaways: [
      'Urutan Refinitiv SCREENER: eikon.refinitiv.com -> SCREENER -> Universe (Public Companies) -> Filter Country (Indonesia) & Sector (Financials) -> Data Item Library -> Series: Last 10 FY.',
      'Format wide (1 baris = 1 bank dengan kolom FY0..FY-9) harus disusun ulang menjadi format long (1 baris = 1 bank per tahun) untuk xtset.',
      'Membaca Table 4 jurnal: fokus hanya pada angka berbintang (*, **, ***). Misal GD1 = 0.353*** (t=7.15) berarti positif signifikan 1%; BS = -0.617** (t=-2.32) berarti negatif signifikan 5%; LEV (t=-0.66) tidak berpengaruh.',
      'Membaca R-squared (Table 3: R-sq within = 0.116): model mampu menjelaskan 11,6% variasi variabel dependen, sedangkan 88,4% dijelaskan faktor lain di luar model.',
    ],
    formulaOrRule: {
      label: 'Interpretasi Daya Jelas Model (R²)',
      expression: 'Daya Jelas (%) = R² × 100%   |   Faktor Luar Model = (1 − R²) × 100%',
      note: 'Dalam riset sosial/keuangan panel, R² 11,6% masih tergolong wajar selama spesifikasi model dan uji asumsi/endogeneitas valid.',
    },
    stataCommands: [
      {
        label: 'Konsep Reshape Wide ke Long di Stata (Opsional)',
        code: `* Jika nama kolom sudah diseragamkan misal aset2020 aset2021 ...
reshape long aset liab esg, i(Ticker) j(Year)`,
        outputSummary:
          'Mengubah data horizontal Refinitiv (FY0..FY-9) menjadi baris panel memanjang siap xtset Ticker Year.',
      },
    ],
    screenshotIds: ['ss-20', 'ss-21', 'ss-22', 'ss-23'],
  },
];

export const METHOD_COMPARISON: MethodComparisonRow[] = [
  {
    method: 'Fixed Effects (FE)',
    stataCommand: 'xtreg Y X1 X2, fe',
    whenToUse:
      'Ketika karakteristik unik antar bank berkorelasi dengan variabel X dan fokus analisis adalah perubahan di dalam masing-masing perusahaan (within-variation).',
    keyCriteria: 'Hausman test p < 0.05 (tolak H0).',
    sessionNote:
      'Pada data latihan, FE berganda menghasilkan ROA2 (p=0.991) dan LogTA (p=0.170) yang belum signifikan.',
  },
  {
    method: 'Random Effects (RE)',
    stataCommand: 'xtreg Y X1 X2, re',
    whenToUse:
      'Ketika perbedaan antar bank dianggap acak dan tidak berkorelasi dengan prediktor, atau ada variabel yang relatif konstan antar waktu.',
    keyCriteria: 'BP-LM (xttest0) p < 0.05 dan Hausman test p > 0.05.',
    sessionNote:
      'Terpilih pada data Bank_Conventional (BP-LM p=0.0000; Hausman p=0.4579). LogTA signifikan 10% (p=0.079).',
  },
  {
    method: 'RE Robust Clustered SE',
    stataCommand: 'xtreg Y X1 X2, re r',
    whenToUse:
      'Saat model terpilih (RE/FE) mengalami gejala heteroskedastisitas atau autokorelasi serial pada panel.',
    keyCriteria: 'Mengelompokkan error per ID perusahaan (39 klaster BankId).',
    sessionNote:
      'Nilai koefisien LogTA tetap 6.530, dengan z = 1.89 dan p = 0.059 (*) setelah disesuaikan pada 39 klaster.',
  },
  {
    method: 'System GMM (Dinamis)',
    stataCommand: 'xtabond2 Y L.Y X1 X2, gmm(..., collapse) ivstyle(...) twostep',
    whenToUse:
      'Saat nilai Y saat ini dipengaruhi Y tahun lalu (L.Y), T pendek & N besar, serta diduga ada endogeneitas/kausalitas dua arah.',
    keyCriteria: 'AR(1) < 0.05; AR(2), Sargan, Hansen > 0.05; Instrumen < Grup.',
    sessionNote:
      'L1.NPLId sangat kuat (0.775***) dan ROA2 menjadi signifikan negatif (-4.02e-06**). Instrumen=19 < Grup=39.',
  },
  {
    method: 'IV / 2SLS',
    stataCommand: 'xtivreg2 Y (X_endog = Z1) X2, fe gmm endog(X_endog)',
    whenToUse:
      'Ketika tersedia variabel instrumen eksternal berbasis literatur untuk memecahkan reverse causality atau omitted variable bias.',
    keyCriteria: 'Anderson LM p < 0.05; Cragg-Donald F > 16.38 (Stock-Yogo 10%).',
    sessionNote:
      'Demo memakai LIRId gagal valid (Cragg-Donald F = 0.603 < 16.38 -> weak instrument).',
  },
];

export const QA_ITEMS: QaItem[] = [
  {
    id: 'qa-1',
    speaker: 'Firnas Shotta',
    timestamp: '30:27',
    question:
      'Mengapa beberapa perintah seperti uji heteroskedastisitas (xttest3) dan autokorelasi (xtserial) terkadang memunculkan error atau tidak dikenali Stata?',
    answerSummary:
      'Perintah lanjutan seperti xttest3, xtserial, esttab, winsor2, xtabond2, dan xtivreg2 bukan command bawaan (built-in) Stata, melainkan modul komunitas yang harus dipasang sekali menggunakan perintah ssc install.',
    actionableTakeaway:
      'Jalankan ssc install xttest3, ssc install xtserial, ssc install winsor2, ssc install xtabond2, atau ssc install estout saat terhubung ke internet.',
  },
  {
    id: 'qa-2',
    speaker: 'Kevin Alifiano',
    timestamp: '33:16 & 60:11',
    question:
      'Apakah ada cara mengetahui apakah jumlah instrumen di GMM terlalu banyak? Serta bagaimana jika ingin mengakses database perbankan selain Refinitiv Eikon?',
    answerSummary:
      'Pada xtabond2, bandingkan langsung baris "Number of instruments" dengan "Number of groups". Instrumen wajib lebih kecil dari jumlah perusahaan (pada demo: 19 instrumen vs 39 bank, agak mendekati batas tetapi masih aman; bisa diperkecil dengan collapse atau membatasi lag). Untuk akses data perbankan gratis/alternatif selain Refinitiv kampus, mahasiswa di Solo dapat memanfaatkan fasilitas database BankFocus di kantor perwakilan Bank Indonesia (BI) Solo.',
    actionableTakeaway:
      'Jaga rasio Instrumen < Grup pada GMM; manfaatkan layanan riset kampus atau terminal BankFocus di BI bila membutuhkan data perbankan terstandarisasi.',
  },
];

export const FULL_DO_FILE = `* ============================================================
* DO-FILE PRAKTIKUM REGRESI DATA KEUANGAN (STATA)
* Sumber: Rekaman Workshop Bimo Saktiawan (Dataset Bank_Conventional.xlsx)
* ============================================================

clear
set more off
cd "C:\\Users\\ASUS\\Downloads"

* 1. Impor Data Excel & Konversi Kolom Teks (String -> Numerik)
import excel Bank_Conventional.xlsx, first clear
encode Bank_Name, gen(BankId)
encode Total_Assets, gen(Total_AssetsId)
encode Total_Liabilities, gen(Total_LiabilitiesId)
encode NPL, gen(NPLId)
encode LIR, gen(LIRId)
* Catatan: Year sudah numerik; menjalankan encode pada Year memicu error r(107)

* 2. Pembentukan Variabel Rasio, Outlier Check & Logaritma
gen ROA2 = NIAT / Total_AssetsId
* winsor2 ROA2, cuts(1 99) replace
sum ROA2, d

gen LogTA = log(Total_AssetsId)
sum LogTA, d

* 3. Deklarasi Struktur Panel
xtset BankId Year

* 4. Regresi Panel Dasar & Seleksi Model (OLS vs RE vs FE)
xtreg NPLId ROA2, fe
xtreg NPLId ROA2 LogTA, fe
est store FE

xtreg NPLId ROA2 LogTA, re
est store RE
xttest0

hausman FE RE, sigmamore

* 5. Statistik Deskriptif, Korelasi & Ekspor Tabel ke Word
sum NPLId ROA2 LogTA
corr NPLId ROA2 LogTA

eststo clear
eststo: xtreg NPLId ROA2 LogTA, re
esttab using Table4.rtf, stats(N N_g r2_w) t star(* 0.1 ** 0.05 *** 0.01) replace

* 6. Koreksi Asumsi Klasik (Clustered Robust SE)
* ssc install xttest3
* ssc install xtserial
xtreg NPLId ROA2 LogTA, re r

* 7. Estimasi Panel Dinamis (Two-Step System GMM)
xtabond2 NPLId L.NPLId ROA2 LogTA, gmm(L.NPLId ROA2 LogTA, collapse) ivstyle(LogTA, equation(level)) twostep

* 8. Uji Endogeneitas & Instrumental Variable (2SLS)
xtreg ROA2 LIRId LogTA, re
xtivreg2 NPLId (ROA2 = LIRId) LogTA, fe gmm endog(ROA2)
`;
