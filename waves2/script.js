// =====================================================================
// W.A.V.E.S. — Waste Analytics and Volume Estimation System
// Barangay Mandaragat, Puerto Princesa City · all volumes in TONS
// =====================================================================
// DATA — copied from the output tables of the verified analysis pipeline:
//   RECORDS_RAW      02_imputation/complete_series.csv + estimated_values.csv
//                    [week, date, tons, status, imputation method, weeks used, gap length]
//   TEST_RAW         07_evaluation/test_forecast.csv
//                    [week, date, actual, forecast, lower 95%, upper 95%, imputed?]
//   FORECAST_RAW     08_forecast/forecast_12_weeks.csv  [week, date, forecast, lower 95%, upper 95%]
//   RELIABILITY_RAW  08_forecast/reliability_by_origin.csv
//                    [last week used, weeks forecast, recorded weeks, weekly acc %, total acc %]
//   WINDOW_RAW       02_imputation/window_comparison(.csv / _training_only.csv)
//                    [window, MAE all, acc all, MAE training, acc training]
//   TRAIN_RAW        06_model_fitting/training_fitted_values.csv  [week, tons, fitted tons, imputed?]
//   AIC_RAW          05_model_selection/candidate_models_aic.csv  [model, AIC, within 2 points?]
// Values are kept at full precision; rounding happens only when they are displayed.
// =====================================================================
const LOCATION = "Barangay Mandaragat";
const RECORDS_RAW = [[1, "2025-02-01", 2.0, "recorded", "", "", 0], [2, "2025-02-08", 1.5, "imputed", "Linear interpolation", "1 3", 1], [3, "2025-02-15", 1.0, "recorded", "", "", 0], [4, "2025-02-22", 0.4, "recorded", "", "", 0], [5, "2025-03-01", 8.0, "recorded", "", "", 0], [6, "2025-03-08", 6.0, "recorded", "", "", 0], [7, "2025-03-15", 6.0, "recorded", "", "", 0], [8, "2025-03-22", 4.666666666666667, "imputed", "Linear interpolation", "7 10", 2], [9, "2025-03-29", 3.3333333333333335, "imputed", "Linear interpolation", "7 10", 2], [10, "2025-04-05", 2.0, "recorded", "", "", 0], [11, "2025-04-12", 5.0, "recorded", "", "", 0], [12, "2025-04-19", 5.0, "imputed", "Linear interpolation", "11 13", 1], [13, "2025-04-26", 5.0, "recorded", "", "", 0], [14, "2025-05-03", 2.0, "recorded", "", "", 0], [15, "2025-05-10", 2.5, "imputed", "Linear interpolation", "14 16", 1], [16, "2025-05-17", 3.0, "recorded", "", "", 0], [17, "2025-05-24", 10.5, "imputed", "Linear interpolation", "16 18", 1], [18, "2025-05-31", 18.0, "recorded", "", "", 0], [19, "2025-06-07", 12.4, "recorded", "", "", 0], [20, "2025-06-14", 1.0, "recorded", "", "", 0], [21, "2025-06-21", 2.333333333333333, "imputed", "Linear interpolation", "20 23", 2], [22, "2025-06-28", 3.6666666666666665, "imputed", "Linear interpolation", "20 23", 2], [23, "2025-07-05", 5.0, "recorded", "", "", 0], [24, "2025-07-13", 6.0, "recorded", "", "", 0], [25, "2025-07-19", 5.333333333333333, "imputed", "Linear interpolation", "24 27", 2], [26, "2025-07-26", 4.666666666666667, "imputed", "Linear interpolation", "24 27", 2], [27, "2025-08-02", 4.0, "recorded", "", "", 0], [28, "2025-08-09", 2.0, "recorded", "", "", 0], [29, "2025-08-16", 3.0, "recorded", "", "", 0], [30, "2025-08-23", 5.0, "recorded", "", "", 0], [31, "2025-08-30", 4.0, "recorded", "", "", 0], [32, "2025-09-06", 6.0, "recorded", "", "", 0], [33, "2025-09-13", 4.0, "recorded", "", "", 0], [34, "2025-09-20", 4.125, "imputed", "Moving average", "30 31 32 33 37 39 41 42", 3], [35, "2025-09-27", 4.125, "imputed", "Moving average", "30 31 32 33 37 39 41 42", 3], [36, "2025-10-04", 4.125, "imputed", "Moving average", "30 31 32 33 37 39 41 42", 3], [37, "2025-10-11", 1.0, "recorded", "", "", 0], [38, "2025-10-18", 1.5, "imputed", "Linear interpolation", "37 39", 1], [39, "2025-10-25", 2.0, "recorded", "", "", 0], [40, "2025-11-01", 6.0, "imputed", "Linear interpolation", "39 41", 1], [41, "2025-11-08", 10.0, "recorded", "", "", 0], [42, "2025-11-14", 1.0, "recorded", "", "", 0], [43, "2025-11-22", 7.0, "recorded", "", "", 0], [44, "2025-11-29", 9.0, "recorded", "", "", 0], [45, "2025-12-06", 4.0, "recorded", "", "", 0], [46, "2025-12-13", 3.0, "recorded", "", "", 0], [47, "2025-12-20", 4.0, "recorded", "", "", 0], [48, "2025-12-27", 5.0, "recorded", "", "", 0], [49, "2026-01-07", 7.0, "recorded", "", "", 0], [50, "2026-01-10", 4.0, "recorded", "", "", 0], [51, "2026-01-17", 3.0, "recorded", "", "", 0], [52, "2026-01-24", 4.0, "recorded", "", "", 0], [53, "2026-01-31", 8.0, "recorded", "", "", 0], [54, "2026-02-07", 10.0, "recorded", "", "", 0], [55, "2026-02-14", 4.0, "recorded", "", "", 0], [56, "2026-02-21", 5.0, "recorded", "", "", 0], [57, "2026-02-28", 5.0, "recorded", "", "", 0], [58, "2026-03-07", 3.0, "recorded", "", "", 0], [59, "2026-03-14", 2.0, "recorded", "", "", 0], [60, "2026-03-21", 3.0, "recorded", "", "", 0], [61, "2026-03-28", 2.0, "recorded", "", "", 0], [62, "2026-04-05", 5.0, "recorded", "", "", 0], [63, "2026-04-11", 3.0, "recorded", "", "", 0], [64, "2026-04-18", 3.0, "recorded", "", "", 0], [65, "2026-04-25", 2.0, "recorded", "", "", 0], [66, "2026-05-03", 2.3333333333333335, "imputed", "Linear interpolation", "65 68", 2], [67, "2026-05-09", 2.6666666666666665, "imputed", "Linear interpolation", "65 68", 2], [68, "2026-05-16", 3.0, "recorded", "", "", 0], [69, "2026-05-23", 5.0, "recorded", "", "", 0], [70, "2026-05-30", 8.0, "recorded", "", "", 0], [71, "2026-06-06", 2.0, "recorded", "", "", 0], [72, "2026-06-13", 2.0, "recorded", "", "", 0], [73, "2026-06-20", 3.0, "recorded", "", "", 0], [74, "2026-06-27", 2.0, "recorded", "", "", 0], [75, "2026-07-04", 3.0, "recorded", "", "", 0], [76, "2026-07-11", 4.0, "recorded", "", "", 0], [77, "2026-07-18", 3.0, "recorded", "", "", 0], [78, "2026-07-25", 2.0, "recorded", "", "", 0], [79, "2026-08-01", 3.0, "recorded", "", "", 0], [80, "2026-08-08", 2.0, "recorded", "", "", 0], [81, "2026-08-15", 3.0, "recorded", "", "", 0], [82, "2026-08-22", 2.0, "recorded", "", "", 0], [83, "2026-08-29", 4.0, "recorded", "", "", 0], [84, "2026-09-05", 6.0, "recorded", "", "", 0], [85, "2026-09-12", 3.0, "recorded", "", "", 0], [86, "2026-09-19", 3.0, "imputed", "Linear interpolation", "85 87", 1], [87, "2026-09-26", 3.0, "recorded", "", "", 0], [88, "2026-10-02", 2.0, "recorded", "", "", 0], [89, "2026-10-10", 5.0, "recorded", "", "", 0], [90, "2026-10-17", 2.0, "recorded", "", "", 0], [91, "2026-10-24", 4.0, "recorded", "", "", 0]];
const TEST_RAW = [[74, "2026-06-27", 2.0, 3.510745646552313, 1.047944866579533, 11.76143458292383, false], [75, "2026-07-04", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [76, "2026-07-11", 4.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [77, "2026-07-18", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [78, "2026-07-25", 2.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [79, "2026-08-01", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [80, "2026-08-08", 2.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [81, "2026-08-15", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [82, "2026-08-22", 2.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [83, "2026-08-29", 4.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [84, "2026-09-05", 6.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [85, "2026-09-12", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [86, "2026-09-19", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, true], [87, "2026-09-26", 3.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [88, "2026-10-02", 2.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [89, "2026-10-10", 5.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [90, "2026-10-17", 2.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false], [91, "2026-10-24", 4.0, 3.6047865046213836, 1.0055666072296234, 12.922550978200029, false]];
const FORECAST_RAW = [[92, "2026-10-31", 3.8790189606074312, 1.2434917957781666, 12.100432144255368], [93, "2026-11-07", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [94, "2026-11-14", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [95, "2026-11-21", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [96, "2026-11-28", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [97, "2026-12-05", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [98, "2026-12-12", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [99, "2026-12-19", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [100, "2026-12-26", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [101, "2027-01-02", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [102, "2027-01-09", 3.4679586390427244, 1.0543056176978776, 11.407258882269803], [103, "2027-01-16", 3.4679586390427244, 1.0543056176978776, 11.407258882269803]];
const RELIABILITY_RAW = [[30, "31 to 42", 7, 42.79405955472193, 90.73878085663273], [32, "33 to 44", 7, 34.11299658108774, 77.24485249699532], [34, "35 to 46", 8, 37.83783783783784, 78.97988993261534], [36, "37 to 48", 10, 46.130771303118784, 80.17475446343562], [38, "39 to 50", 11, 53.02965966232528, 67.11557093009876], [40, "41 to 52", 12, 58.948746149162794, 70.31481625398058], [42, "43 to 54", 12, 55.571092759159505, 57.96044611416055], [44, "45 to 56", 12, 67.05307374467881, 71.91044872703306], [46, "47 to 58", 12, 65.19990673672947, 68.90869648971784], [48, "49 to 60", 12, 63.468642531656265, 75.4498118585596], [50, "51 to 62", 12, 61.93449658993537, 81.23035832278907], [52, "53 to 64", 12, 60.71236318800241, 83.26092617758464], [54, "55 to 66", 11, 64.62222411360592, 84.09154529637226], [56, "57 to 68", 10, 63.22095562491521, 75.50071619411915], [58, "59 to 70", 10, 58.785159862806026, 95.45004140796718], [60, "61 to 72", 10, 54.41783985626735, 92.98027883189776], [62, "63 to 74", 10, 51.10863400800437, 84.55098621835525], [64, "65 to 76", 10, 56.728004370670384, 91.36263733618458], [66, "67 to 78", 11, 58.903356359390884, 91.74954615282212], [68, "69 to 80", 12, 56.83315694779177, 89.0568903952226], [70, "71 to 82", 12, 52.212838513067574, 54.22256018622395], [72, "73 to 84", 12, 66.76662819686611, 83.90230858092092], [74, "75 to 86", 11, 70.51339999774686, 89.60500903808638], [76, "77 to 88", 11, 63.13046479240662, 80.38795429598566], [78, "79 to 90", 11, 65.27239676590034, 90.57381014930867]];
const WINDOW_RAW = [[1, 1.805, 55.099502487562184, 2.18641975308642, 52.44360902255639], [2, 1.7786324786324785, 56.041402619349384, 2.0974358974358975, 54.60599334073252], [3, 1.6213450292397664, 59.73129992737835, 1.8148148148148147, 60.52366565961732], [4, 1.531798245614035, 61.95533769063181, 1.7118055555555556, 62.764350453172206], [5, 1.5135087719298246, 62.40958605664488, 1.7505555555555556, 61.9214501510574], [6, 1.5347953216374268, 61.88090050835149, 1.8212962962962962, 60.382678751258815], [7, 1.5302445302445304, 62.00063918184723, 1.8174603174603179, 60.46611998273629], [8, 1.540972222222222, 62.00342465753425, 1.8268115942028984, 60.60937500000001]];
const TRAIN_RAW = [[1, 2.0, 3.6047865046213836, false], [2, 1.5, 3.0131736757675407, true], [3, 1.0, 2.852919095196713, false], [4, 0.4, 2.5269062498975154, false], [5, 8.0, 1.9287147619759972, false], [6, 6.0, 5.841565393335007, false], [7, 6.0, 3.637670726173046, false], [8, 4.666666666666667, 4.2719698652109885, true], [9, 3.3333333333333335, 3.7145229884074236, true], [10, 2.0, 3.474738997778662, false], [11, 5.0, 2.9886417330035417, false], [12, 5.0, 4.292609282315154, true], [13, 5.0, 3.7963002175251996, false], [14, 2.0, 3.9579304416426053, false], [15, 2.5, 2.8594689712647288, true], [16, 3.0, 3.4441373550831647, false], [17, 10.5, 3.4397970677024503, true], [18, 18.0, 5.264343769647882, false], [19, 12.4, 5.470969180577863, false], [20, 1.0, 4.758472179817375, false], [21, 2.333333333333333, 2.1231750812519867, true], [22, 3.6666666666666665, 3.722112898698784, true], [23, 5.0, 3.586473895975641, false], [24, 6.0, 4.035036869592613, false], [25, 5.333333333333333, 4.124293708167332, true], [26, 4.666666666666667, 3.9333888532194115, true], [27, 4.0, 3.8200788261323124, false], [28, 2.0, 3.661526819970938, false], [29, 3.0, 2.9360077010657855, false], [30, 5.0, 3.63125858460986, false], [31, 4.0, 4.018080362779149, false], [32, 6.0, 3.5992739438152435, false], [33, 4.0, 4.287380748304756, false], [34, 4.125, 3.5209061551251573, true], [35, 4.125, 3.803785208354084, true], [36, 4.125, 3.7053319336188446, true], [37, 1.0, 3.738452346708081, false], [38, 1.5, 2.3043088321598506, true], [39, 2.0, 3.1160848559067382, false], [40, 6.0, 3.1011955602988426, true], [41, 10.0, 4.509648552381661, false], [42, 1.0, 4.7232805145002805, false], [43, 7.0, 2.1285300230122917, false], [44, 9.0, 5.399157294347991, false], [45, 4.0, 4.287314356525853, false], [46, 3.0, 3.5209246571757022, false], [47, 4.0, 3.41415460767542, false], [48, 5.0, 3.8038069175560154, false], [49, 7.0, 3.95527815325311, false], [50, 4.0, 4.375319395180263, false], [51, 3.0, 3.496731000240864, false], [52, 4.0, 3.4221524198961486, false], [53, 8.0, 3.8007879075196223, false], [54, 10.0, 4.640456382484929, false], [55, 4.0, 4.677672163328505, false], [56, 5.0, 3.418333953799911, false], [57, 5.0, 4.101322173428788, false], [58, 3.0, 3.855482005364241, false], [59, 2.0, 3.3105917537849208, false], [60, 3.0, 3.0381252560698395, false], [61, 2.0, 3.5893718283646954, false], [62, 5.0, 2.9559044514638484, false], [63, 3.0, 4.308683512495823, false], [64, 3.0, 3.1880633136163166, false], [65, 2.0, 3.5311727932312182, false], [66, 2.3333333333333335, 2.9723472760685654, true], [67, 2.6666666666666665, 3.3205260671149994, true], [68, 3.0, 3.3462714081511127, false], [69, 5.0, 3.4736108016613683, false], [70, 8.0, 4.079057218199667, false], [71, 2.0, 4.530514935362839, false], [72, 2.0, 2.7313223121229466, false], [73, 3.0, 3.243036887909174, false]];
const AIC_RAW = [["ARIMA(0,0,1)", 142.75115530234015, true], ["ARIMA(1,0,2)", 143.1831388242738, true], ["ARIMA(2,0,0)", 143.28945924215398, true], ["ARIMA(2,0,1)", 144.10024480245164, true], ["ARIMA(1,0,0)", 144.2705174475123, true], ["ARIMA(0,0,2)", 144.73769081442688, true], ["ARIMA(1,0,1)", 144.7451925426857, true], ["ARIMA(2,0,2)", 145.65832206474357, false], ["ARIMA(0,0,0)", 148.93230423413647, false]];

// ---------- Documented results (output tables of the verified pipeline) ----------
// These are used for display AND re-checked against values computed from the raw rows above (see verifyData()).
const DOC = {
  h12: { label: "12-week horizon", weeks: "Weeks 74–85", scored: 12, mae: 1.044556514138269, rmse: 1.2208822038449931, accuracy: 66.12249143335343, fcTotal: 43.16339719738754, actTotal: 37.0, totalAcc: 83.34216973679044, flat: 75.67567567567568 },
  all: { label: "All testing weeks", weeks: "Weeks 74–91", scored: 17, mae: 1.0670273337812126, rmse: 1.22488656952876, accuracy: 65.77459495418752, fcTotal: 61.187329720494446, actTotal: 53.0, totalAcc: 84.55220807453878, flat: 73.58490566037736 },
  errorBudget: {                         // all 17 recorded testing weeks
    accuracy: 65.77459495418752, noise: 26.41509433962264, level: 7.810310706189836, lost: 34.22540504581248, flatValue: 3.0,
    kinds: [
      { kind: "Spike weeks", rule: "5 t or more", weeks: 2, share: 20.754716981132077, lost: 7.1517490391645895, noise: 9.433962264150944, level: -2.2822132249863545 },
      { kind: "Typical weeks", rule: "3 to 4 t", weeks: 9, share: 56.60377358490566, lost: 9.083697195970096, noise: 5.660377358490566, level: 3.4233198374795304 },
      { kind: "Low weeks", rule: "2 t or less", weeks: 6, share: 22.641509433962263, lost: 17.98995881067779, noise: 11.320754716981131, level: 6.66920409369666 }
    ]
  },
  imputation: { imputed: 18, linear: 15, movingAvg: 3, estTons: 71.375, allTons: 377.17500000000007, recordedTons: 305.8 },
  methods: [
    { key: "lin", name: "Linear interpolation", used: "Gaps of 1–2 weeks", tested: 141, mae: 1.7966903073286054, rmse: 2.361328178034854, accuracy: 56.56149977137631,
      detail: "1-week gaps: 58.93% (51 values) · 2-week gaps: 55.19% (90 values)",
      text: "Fills the gap with a straight line between known weeks." },
    { key: "ma", name: "Moving average", used: "Gaps of 3 weeks or more (weeks 34–36)", tested: 114, mae: 1.531798245614035, rmse: 2.013897711212779, accuracy: 61.95533769063181,
      detail: "Window: 4 known weeks on each side of the gap",
      text: "Fills the gap with the average of nearby known weeks." }
  ],
  history: { weeks: 73, mean: 4.189041095890411, median: 3.0, sd: 2.852657710307453, min: 0.4, max: 18.0, q1: 2.0, q3: 5.0, limit: 9.5, total: 305.8, big: 25, low: 21 },
  periods: [
    { label: "Feb–Jun 2025", weeksRange: "Weeks 1–20", from: 1, to: 20, n: 14, mean: 5.128571428571428, median: 4.0, max: 18.0, big: 7 },
    { label: "Jul–Dec 2025", weeksRange: "Weeks 21–48", from: 21, to: 48, n: 19, mean: 4.473684210526316, median: 4.0, max: 10.0, big: 8 },
    { label: "Jan–Jun 2026", weeksRange: "Weeks 49–73", from: 49, to: 73, n: 23, mean: 4.173913043478261, median: 3.0, max: 10.0, big: 8 },
    { label: "Jul–Oct 2026", weeksRange: "Weeks 74–91", from: 74, to: 91, n: 17, mean: 3.1176470588235294, median: 3.0, max: 6.0, big: 2 }
  ],
  model: { name: "ARIMA(0,0,1)", skewBefore: 1.9266529181564231, skewAfter: -0.4702561099391545, adf: -6.159266937362127, adfP: 7.240432413792571e-08 },
  params: [
    { name: "Constant", meaning: "Typical weekly level (log tons)", train: 1.2822625469641857, se: 0.10209278710166515, p: 3.513255526385058e-36, final: 1.243566132388906, tons: true },
    { name: "MA(1)", meaning: "Carry-over of last week's error", train: 0.3393428147237531, se: 0.08925283358291171, p: 0.0001435097363024513, final: 0.3088525611747863 },
    { name: "Noise variance (σ²)", meaning: "Unpredictable weekly variation", train: 0.38049995047664087, se: 0.05488525562709611, p: 4.1304608116717945e-12, final: 0.33692089651201695 }
  ],
  checks: [
    { name: "Stability", what: "Effect of errors fades over time", value: "MA = 0.3393", rule: "Between −1 and 1" },
    { name: "Average residual", what: "No consistent over- or under-forecast", value: "0.00095", rule: "|mean| below 0.05" },
    { name: "Ljung-Box test (lag 10)", what: "No leftover weekly pattern in errors", value: "p = 0.7732", rule: "p above 0.05" },
    { name: "Residual autocorrelation, lag 1", what: "One week's error does not predict the next", value: "0.0077", rule: "Inside ±0.2294" },
    { name: "Shapiro-Wilk test", what: "Errors are roughly bell-shaped", value: "p = 0.0654", rule: "p above 0.05" }
  ],
  reliability: { weekly: [57.17234824191422, 34.11299658108774, 70.51339999774686], total: [80.26894546828278, 54.22256018622395, 95.45004140796718], fcTotal: 42.026563990077406, rangeLow: 33.7342797313882, rangeHigh: 50.31884824876661 },
  // weeks whose date is not exactly 7 days after the previous week (Data preparation output)
  irregularDates: { 24: "Sunday, 8 days after the previous week", 25: "6 days after the previous week", 42: "Friday, 6 days after the previous week", 43: "8 days after the previous week",
    49: "Wednesday, 11 days after the previous week", 50: "3 days after the previous week", 62: "Sunday, 8 days after the previous week", 63: "6 days after the previous week",
    66: "Sunday, 8 days after the previous week", 67: "6 days after the previous week", 88: "Friday, 6 days after the previous week", 89: "8 days after the previous week" },
  // documented data note: week 68 is blank in the source sheet, but the analysis dataset uses 3.0 t as a recorded value
  dataNotes: { 68: "Blank in the source sheet; the analysis dataset uses 3.0 t as a recorded value. Confirm with the original logbook." }
};

// =====================================================================
// DERIVED DATA
// =====================================================================
const records = RECORDS_RAW.map(([weekNo, date, tons, status, method, usedWeeks, gapLen]) => ({
  weekNo, date, tons: tons == null ? null : tons, status: tons == null ? "missing" : status, method, usedWeeks, gapLen, location: LOCATION,
  dateNote: DOC.irregularDates[weekNo] || "", dataNote: DOC.dataNotes[weekNo] || ""
}));
const recorded = records.filter(r => r.status === "recorded");
const imputed = records.filter(r => r.status === "imputed");

const testWeeks = TEST_RAW.map(([weekNo, date, actual, forecast, lo, hi, isImputed]) => {
  const diff = actual - forecast, abs = Math.abs(diff);
  const scored = !isImputed && actual > 0;          // imputed weeks and zero actuals are not scored
  return { weekNo, date, actual, forecast, lo, hi, imputed: isImputed, diff, abs, sq: diff * diff, scored,
    acc: scored ? Math.max(0, 100 - abs / actual * 100) : null, inside: actual >= lo && actual <= hi };
});
const h12Weeks = testWeeks.filter(w => w.weekNo <= 85);

const forecast = FORECAST_RAW.map(([weekNo, date, value, lower, upper]) => ({ weekNo, date, value, lower, upper, location: LOCATION }));

function metrics(rows) {
  const s = rows.filter(r => r.scored), n = s.length;
  const sumAbs = s.reduce((a, r) => a + r.abs, 0), sumAct = s.reduce((a, r) => a + r.actual, 0), sumFc = s.reduce((a, r) => a + r.forecast, 0);
  return { n, mae: sumAbs / n, rmse: Math.sqrt(s.reduce((a, r) => a + r.sq, 0) / n), accuracy: 100 - sumAbs / sumAct * 100,
    fcTotal: sumFc, actTotal: sumAct, totalAcc: 100 - Math.abs(sumFc - sumAct) / sumAct * 100,
    tooHigh: s.filter(r => r.diff < 0).length, tooLow: s.filter(r => r.diff > 0).length, exact: s.filter(r => r.diff === 0).length };
}
const EVAL = { h12: { ...DOC.h12, ...metrics(h12Weeks) }, all: { ...DOC.all, ...metrics(testWeeks) } };

// highest / median / lowest weekly accuracy of the 12-week horizon
function tiers(rows) {
  const s = rows.filter(r => r.scored), vals = s.map(r => r.acc).sort((a, b) => a - b), n = vals.length;
  const same = (a, b) => Math.abs(a - b) < 1e-9, weeksWith = (v) => s.filter(r => same(r.acc, v)).map(r => r.weekNo);
  const hi = vals[n - 1], lo = vals[0];
  let median, medNote, medWeeks;
  if (n % 2) { median = vals[(n - 1) / 2]; medWeeks = weeksWith(median); medNote = "Middle value of the weekly accuracies"; }
  else {
    const a = vals[n / 2 - 1], b = vals[n / 2]; median = (a + b) / 2;
    if (same(a, b)) { medWeeks = weeksWith(a); medNote = `Both middle values (6th and 7th of ${n}) are ${f2(a)}%`; }
    else { medWeeks = [...new Set([...weeksWith(a), ...weeksWith(b)])]; medNote = `Average of the two middle values, ${f2(a)}% and ${f2(b)}%`; }
  }
  return { hi: { value: hi, weeks: weeksWith(hi) }, lo: { value: lo, weeks: weeksWith(lo) }, med: { value: median, weeks: medWeeks, note: medNote },
    mean: vals.reduce((a, b) => a + b, 0) / n };
}
const TIERS = tiers(h12Weeks);

// Re-check documented numbers against values computed from the raw rows. Problems are logged, never hidden.
function verifyData() {
  const close = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol, issues = [];
  const chk = (name, a, b, tol) => { if (!close(a, b, tol)) issues.push(`${name}: documented ${b}, computed ${a}`); };
  ["h12", "all"].forEach(k => ["mae", "rmse", "accuracy", "fcTotal", "actTotal", "totalAcc"].forEach(m => chk(`${k}.${m}`, metrics(k === "h12" ? h12Weeks : testWeeks)[m], DOC[k][m])));
  chk("records", records.length, 91, 0); chk("recorded weeks", recorded.length, DOC.history.weeks, 0);
  chk("imputed weeks", imputed.length, DOC.imputation.imputed, 0);
  chk("linear weeks", imputed.filter(r => r.method === "Linear interpolation").length, DOC.imputation.linear, 0);
  chk("moving-average weeks", imputed.filter(r => r.method === "Moving average").length, DOC.imputation.movingAvg, 0);
  chk("estimated tons", imputed.reduce((a, r) => a + r.tons, 0), DOC.imputation.estTons);
  chk("recorded tons", recorded.reduce((a, r) => a + r.tons, 0), DOC.history.total, 1e-6);
  chk("mean", recorded.reduce((a, r) => a + r.tons, 0) / recorded.length, DOC.history.mean);
  const eb = DOC.errorBudget; chk("error budget sums to 100", eb.accuracy + eb.noise + eb.level, 100, 1e-9);
  chk("error budget accuracy = all-test accuracy", eb.accuracy, DOC.all.accuracy);
  chk("points lost by kind", eb.kinds.reduce((a, k) => a + k.lost, 0), eb.lost);
  chk("forecast weeks", forecast.length, 12, 0);
  chk("forecast total", forecast.reduce((a, r) => a + r.value, 0), DOC.reliability.fcTotal);
  DOC.periods.forEach(p => { const w = recorded.filter(r => r.weekNo >= p.from && r.weekNo <= p.to); chk(`${p.label} mean`, w.reduce((a, r) => a + r.tons, 0) / w.length, p.mean); chk(`${p.label} n`, w.length, p.n, 0); });
  if (issues.length) console.warn("W.A.V.E.S. data check found differences:\n" + issues.join("\n"));
  else console.info("W.A.V.E.S. data check: all documented values match the raw rows.");
  return issues;
}

// =====================================================================
// HELPERS
// =====================================================================
const $ = (id) => document.getElementById(id);
const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function f2(n) { return Number(n).toFixed(2); }
const f1 = (n) => Number(n).toFixed(1);
const d0 = (iso) => new Date(iso + "T00:00:00");
const fmtDate = (iso) => d0(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const fmtShort = (iso) => d0(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const listWeeks = (ws) => ws.length === 1 ? `Week ${ws[0]}` : `Weeks ${ws.slice(0, -1).join(", ")} & ${ws[ws.length - 1]}`;
const pval = (p) => p < 0.0001 ? "< 0.0001" : p.toFixed(4);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const help = () => "";

const ICONS = {
  target: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.5" stroke="currentColor" stroke-width="1.8"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 16 16 4l4 4L8 20l-4-4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m8 12 2 2M11 9l2 2M14 6l2 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 14c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 3.8-1.6 5-1M3 9c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 3.8-1.6 5-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  sum: '<svg viewBox="0 0 24 24" fill="none"><path d="M17 5H7l6 7-6 7h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 19V5m0 0-6 6m6-6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="15" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 16 8 9l3 4 3-6 6 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 2.5"/></svg>',
  model: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M9 9h6v6H9z" stroke="currentColor" stroke-width="1.8"/></svg>',
  log: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 19c4 0 6-14 16-14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  split: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 12h16M14 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" stroke="currentColor" stroke-width="1.8"/></svg>',
  bar: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 20V10M12 20V4M19 20v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

function kpi({ label, value, unit = "", sub = "", icon = "", tone = "blue", cls = "", tip = "" }) {
  return `<div class="card kpi ${cls}">
    <div class="kpi-top">${icon ? `<span class="kpi-ico ico-${tone}" aria-hidden="true">${ICONS[icon]}</span>` : ""}<p class="kpi-label">${label}</p>${tip ? help(tip) : ""}</div>
    <p class="kpi-value">${value}${unit ? `<small>${unit}</small>` : ""}</p>${sub ? `<p class="kpi-sub">${sub}</p>` : ""}</div>`;
}
function badgeFor(r) {
  if (r.status === "recorded") return `<span class="badge rec">Recorded</span>`;
  if (r.status === "imputed") return `<span class="badge imp">Imputed</span>`;
  return `<span class="badge miss">Missing</span>`;
}
function legendList(items) {
  return items.map(([sw, label, value]) => `<div class="li"><i class="sw" style="${sw}"></i><span>${label}</span><b>${value}</b></div>`).join("");
}

let toastTimer;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

// =====================================================================
// CHART INFRASTRUCTURE (one registry; every chart is destroyed before it is redrawn)
// =====================================================================
const charts = {};
function destroyChart(id) { if (charts[id]) { charts[id].destroy(); delete charts[id]; } }
function destroyAll() { Object.keys(charts).forEach(destroyChart); }
function draw(id, maker) {
  destroyChart(id);
  const cv = $(id); if (!cv) return;
  if (typeof Chart === "undefined") {
    if (!cv.parentElement.querySelector(".chart-fallback")) cv.insertAdjacentHTML("afterend", '<p class="chart-fallback">The chart library could not load. Check the internet connection and reload the page. All values are still shown in the tables.</p>');
    cv.hidden = true; return;
  }
  try { charts[id] = maker(cv); } catch (e) { console.error("Chart " + id, e); }
}
const font = (size = 12, weight = "400") => ({ family: "Plus Jakarta Sans, system-ui, sans-serif", size, weight });
function scales({ yTitle = "", xTitle = "", yMin, yMax, beginAtZero = true, yTicks = {}, xTicks = {}, stacked = false } = {}) {
  return {
    x: { stacked, grid: { display: false }, border: { color: css("--line") }, title: xTitle ? { display: true, text: xTitle, color: css("--muted"), font: font(12, "500") } : undefined,
      ticks: { color: css("--muted"), font: font(12), ...xTicks } },
    y: { stacked, min: yMin, max: yMax, beginAtZero, grid: { color: css("--grid") }, border: { display: false },
      title: yTitle ? { display: true, text: yTitle, color: css("--muted"), font: font(12, "500") } : undefined,
      ticks: { color: css("--muted"), font: font(11.5), ...yTicks } }
  };
}
function tooltip() { return { enabled: false }; }   // no pop-up boxes on charts
function pattern(base, kind) {
  const c = document.createElement("canvas"); c.width = c.height = 8; const x = c.getContext("2d");
  x.fillStyle = base; x.fillRect(0, 0, 8, 8); x.fillStyle = x.strokeStyle = "rgba(255,255,255,.45)";
  if (kind === "dots") { x.beginPath(); x.arc(4, 4, 1.3, 0, Math.PI * 2); x.fill(); }
  else { x.lineWidth = 1.6; x.beginPath(); x.moveTo(-2, 10); x.lineTo(10, -2); x.moveTo(6, 10); x.lineTo(10, 6); x.moveTo(-2, 2); x.lineTo(2, -2); x.stroke(); }
  return x.createPattern(c, "repeat");
}
const baseOpts = (extra = {}) => ({ responsive: true, maintainAspectRatio: false, animation: false, ...extra });

// =====================================================================
// DASHBOARD
// =====================================================================
const OVER = '<span class="badge fc plain">▲ Overestimated</span>', UNDER = '<span class="badge past plain">▼ Underestimated</span>';

// labels above each week and a soft band behind the selected week (works for one or two bars per week)
const weekLabelPlugin = {
  id: "weekLabels",
  beforeDatasetsDraw(chart, _, o) {
    if (!o || o.selected < 0) return;
    const metas = chart.data.datasets.map((_, d) => chart.getDatasetMeta(d).data[o.selected]).filter(Boolean); if (!metas.length) return;
    const ctx = chart.ctx, { top, bottom } = chart.chartArea, pad = 8;
    const x0 = Math.min(...metas.map(m => m.x - m.width / 2)) - pad, x1 = Math.max(...metas.map(m => m.x + m.width / 2)) + pad;
    ctx.save(); ctx.fillStyle = css("--select-band"); ctx.beginPath(); ctx.roundRect(x0, top, x1 - x0, bottom - top, 10); ctx.fill(); ctx.restore();
  },
  afterDatasetsDraw(chart, _, o) {
    if (!o) return;
    const ctx = chart.ctx; ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    o.labels.forEach(([text, color], i) => {
      const metas = chart.data.datasets.map((_, d) => chart.getDatasetMeta(d).data[i]).filter(Boolean); if (!metas.length) return;
      const crowd = o.labels.length > 12, x = metas.reduce((s, m) => s + m.x, 0) / metas.length;
      const y = Math.min(...metas.map(m => m.y)) - 6 - (crowd && i % 2 ? 15 : 0);   // stagger labels when weeks are tight
      ctx.font = `${i === o.selected ? 700 : 600} ${crowd ? 11 : 12}px Plus Jakarta Sans, sans-serif`; ctx.fillStyle = color; ctx.fillText(text, x, y);
    });
    ctx.restore();
  }
};
function weekKeys(canvasId, rows, getSel, setSel) {
  $(canvasId).addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = rows.findIndex(r => r.weekNo === getSel()), n = Math.min(rows.length - 1, Math.max(0, i + (e.key === "ArrowRight" ? 1 : -1)));
    setSel(rows[n].weekNo);
  });
}
const weekOpts = (rows, sel) => rows.map(w => `<option value="${w.weekNo}" ${w.weekNo === sel ? "selected" : ""}>Week ${w.weekNo} · ${fmtShort(w.date)}</option>`).join("");

// ---------- DASHBOARD: the 12-week forecast, weeks 92–103 ----------
function renderDashboard() {
  const e = EVAL.h12;
  $("dashMain").innerHTML =
    kpi({ label: "Overall MAE", value: f2(e.mae), unit: "tons", icon: "ruler", cls: "main" }) +
    kpi({ label: "Overall RMSE", value: f2(e.rmse), unit: "tons", icon: "wave", cls: "main" }) +
    kpi({ label: "12-Week Accuracy", value: f2(e.accuracy), unit: "%", icon: "target", cls: "main feature" });
  const T = TIERS, tier = (mark, tone, label, t) => `<div class="card kpi tier">
      <span class="tier-mark ico-${tone}" aria-hidden="true">${mark}</span>
      <div class="grow"><p class="kpi-label">${label}</p><p class="kpi-value">${f2(t.value)}<small>%</small></p><p class="kpi-sub">Test ${listWeeks(t.weeks).toLowerCase()}</p></div></div>`;
  $("dashTiers").innerHTML =
    tier("▲", "green", "Highest Accuracy", T.hi) + tier("●", "blue", "Median Accuracy", T.med) + tier("▼", "rose", "Lowest Accuracy", T.lo);
  renderReport();
}
let selFc = 92;   // week 1 of the forecast is shown by default
function dashChart(cv) {
  const cwi = currentForecastIndex(), sel = forecast.findIndex(r => r.weekNo === selFc);
  return new Chart(cv, {
    type: "bar",
    data: { labels: forecast.map((r, i) => i === cwi ? [`W${r.weekNo}`, "Current"] : `W${r.weekNo}`),
      datasets: [{ label: "Forecast", data: forecast.map(r => r.value), backgroundColor: forecast.map((_, i) => i === cwi || i === sel ? css("--blue-strong") : css("--blue")),
        borderRadius: 10, borderSkipped: false, categoryPercentage: .7, maxBarThickness: 46 }] },
    options: baseOpts({
      layout: { padding: { top: 26 } }, interaction: { mode: "index", intersect: false },
      onClick: (_, els) => { if (els.length) selectFc(forecast[els[0].index].weekNo); },
      onHover: (e, els) => { e.native.target.style.cursor = els.length ? "pointer" : "default"; },
      plugins: { legend: { display: false }, tooltip: tooltip(), weekLabels: { labels: forecast.map(r => [f2(r.value) + " t", css("--ink")]), selected: sel } },
      scales: scales({ yTitle: "Tons", xTitle: "Forecast week", yMax: 5, yTicks: { stepSize: 1 } })
    }),
    plugins: [weekLabelPlugin]
  });
}
function selectFc(weekNo) {
  selFc = weekNo; const c = charts.dashChart;
  if (c) { const si = forecast.findIndex(r => r.weekNo === selFc), ci = currentForecastIndex(); c.options.plugins.weekLabels.selected = si;
    c.data.datasets[0].backgroundColor = forecast.map((_, i) => i === ci || i === si ? css("--blue-strong") : css("--blue")); c.update("none"); }
  renderReport();
}
function renderReport() {
  const box = $("weekReport"), i = forecast.findIndex(r => r.weekNo === selFc), r = forecast[i], cwi = currentForecastIndex();
  box.innerHTML = `
    <div class="rep-head"><div class="grow"><h2>Week ${r.weekNo}</h2><p>${fmtDate(r.date)}</p></div>
      <select class="week-select" id="weekPick" aria-label="Choose a forecast week">${weekOpts(forecast, selFc)}</select></div>
    <div class="rep-acc"><b>${f2(r.value)} t</b><span>${forecastStatus(i, cwi)}</span></div>
    <ul class="kv">
      <li><span>Forecast</span><b>${f2(r.value)} t</b></li>
      <li><span>Lower 95%</span><b>${f2(r.lower)} t</b></li>
      <li><span>Upper 95%</span><b>${f2(r.upper)} t</b></li>
      <li><span>Actual</span><b class="muted">Not yet recorded</b></li>
      <li><span>Weekly accuracy</span><b class="muted">—</b></li>
      <li><span>Expected accuracy (12-week test)</span><b>${f2(EVAL.h12.accuracy)}%</b></li>
    </ul>
    <div class="rep-nav">
      <button class="btn ghost" id="repPrev" ${i === 0 ? "disabled" : ""} aria-label="Previous week">← Previous</button>
      <button class="btn ghost" id="repNext" ${i === forecast.length - 1 ? "disabled" : ""} aria-label="Next week">Next →</button>
    </div>`;
  $("repPrev").onclick = () => selectFc(forecast[i - 1].weekNo);
  $("repNext").onclick = () => selectFc(forecast[i + 1].weekNo);
  $("weekPick").onchange = (e) => selectFc(+e.target.value);
}
weekKeys("dashChart", forecast, () => selFc, selectFc);

// ---------- TRAINING DATA: result of the 20% test split, weeks 74–91 ----------
let selTest = 74;
function testChart(cv) {
  const sel = testWeeks.findIndex(w => w.weekNo === selTest), T = tiers(testWeeks);
  return new Chart(cv, {
    type: "bar",
    data: { labels: testWeeks.map(w => "W" + w.weekNo), datasets: [
      { label: "Actual", data: testWeeks.map(w => w.actual), backgroundColor: testWeeks.map(w => w.imputed ? css("--yellow") : css("--green")), borderRadius: 6, borderSkipped: false, categoryPercentage: .76, barPercentage: .9, maxBarThickness: 26 },
      { label: "Forecast", data: testWeeks.map(w => w.forecast), backgroundColor: css("--blue"), borderRadius: 6, borderSkipped: false, categoryPercentage: .76, barPercentage: .9, maxBarThickness: 26 }] },
    options: baseOpts({
      layout: { padding: { top: 42, right: 18 } }, interaction: { mode: "index", intersect: false },
      onClick: (_, els) => { if (els.length) selectTest(testWeeks[els[0].index].weekNo); },
      onHover: (e, els) => { e.native.target.style.cursor = els.length ? "pointer" : "default"; },
      plugins: { legend: { display: false }, tooltip: tooltip(), weekLabels: { selected: sel, labels: testWeeks.map(w => !w.scored ? ["Imputed", css("--yellow-ink")]
        : T.hi.weeks.includes(w.weekNo) ? ["▲ " + f1(w.acc) + "%", css("--green-ink")] : T.lo.weeks.includes(w.weekNo) ? ["▼ " + f1(w.acc) + "%", css("--rose-ink")] : [f1(w.acc) + "%", css("--ink")]) } },
      scales: scales({ yTitle: "Tons", xTitle: "Testing week", yMax: 7, yTicks: { stepSize: 1 } })
    }),
    plugins: [weekLabelPlugin]
  });
}
function selectTest(weekNo) {
  selTest = weekNo; const c = charts.testChart;
  if (c) { c.options.plugins.weekLabels.selected = testWeeks.findIndex(w => w.weekNo === selTest); c.update("none"); }
  renderTestReport();
}
function renderTestReport() {
  const box = $("testReport"), i = testWeeks.findIndex(x => x.weekNo === selTest), w = testWeeks[i];
  box.innerHTML = `
    <div class="rep-head"><div class="grow"><h2>Week ${w.weekNo}</h2><p>${fmtDate(w.date)}</p></div>
      <select class="week-select" id="testPick" aria-label="Choose a testing week">${weekOpts(testWeeks, selTest)}</select></div>
    <div class="rep-acc"><b>${w.scored ? f2(w.acc) + "%" : "Not scored"}</b><span>${w.imputed ? '<span class="badge imp">Imputed</span>' : ""}</span></div>
    <ul class="kv">
      <li><span>Actual</span><b>${f2(w.actual)} t${w.imputed ? " (est.)" : ""}</b></li>
      <li><span>Forecast</span><b>${f2(w.forecast)} t</b></li>
      <li><span>Difference</span><b>${w.diff > 0 ? "+" : ""}${f2(w.diff)} t</b></li>
      <li><span>Status</span><b>${w.diff < 0 ? OVER : UNDER}</b></li>
      <li><span>Absolute error</span><b>${f2(w.abs)} t</b></li>
      <li><span>Squared error</span><b>${f2(w.sq)} t²</b></li>
    </ul>
    <div class="rep-nav">
      <button class="btn ghost" id="testPrev" ${i === 0 ? "disabled" : ""} aria-label="Previous week">← Previous</button>
      <button class="btn ghost" id="testNext" ${i === testWeeks.length - 1 ? "disabled" : ""} aria-label="Next week">Next →</button>
    </div>`;
  $("testPrev").onclick = () => selectTest(testWeeks[i - 1].weekNo);
  $("testNext").onclick = () => selectTest(testWeeks[i + 1].weekNo);
  $("testPick").onchange = (e) => selectTest(+e.target.value);
}
weekKeys("testChart", testWeeks, () => selTest, selectTest);

// =====================================================================
// FORECAST
// =====================================================================
function currentForecastIndex(today = new Date()) {
  const t = new Date(today); t.setHours(0, 0, 0, 0);
  for (let i = forecast.length - 1; i >= 0; i--) {
    const start = d0(forecast[i].date), end = new Date(start); end.setDate(end.getDate() + 7);
    if (t >= start) return t < end ? i : -1;
  }
  return -1;
}
function forecastStatus(i, cwi) {
  if (i === cwi) return '<span class="badge now">Current Week</span>';
  if (cwi === -1 && d0(forecast[i].date) > new Date()) return '<span class="badge fc">Upcoming</span>';
  if (cwi >= 0 && i > cwi) return '<span class="badge fc">Upcoming</span>';
  return '<span class="badge past">Past · no recorded value yet</span>';
}
function forecastStatusText(i, cwi) {
  if (i === cwi) return "Current week";
  if ((cwi >= 0 && i > cwi) || (cwi === -1 && d0(forecast[i].date) > new Date())) return "Upcoming";
  return "Past - no recorded value yet";
}
function renderForecast() {
  const total = forecast.reduce((a, r) => a + r.value, 0), top = forecast.reduce((m, r) => r.value > m.value ? r : m, forecast[0]);
  const scoredTest = testWeeks.filter(w => w.scored), avgAct = scoredTest.reduce((a, w) => a + w.actual, 0) / scoredTest.length;
  $("fcKpis").innerHTML =
    kpi({ label: "Total forecasted waste", value: f2(total), unit: "tons", sub: "Weeks 92–103", icon: "sum", cls: "feature" }) +
    kpi({ label: "Average weekly forecast", value: f2(total / 12), unit: "tons", sub: "Per week", icon: "bar" }) +
    kpi({ label: "Highest forecasted week", value: f2(top.value), unit: "tons", sub: `Week ${top.weekNo} · ${fmtDate(top.date)}`, icon: "up" }) +
    kpi({ label: "Average actual, testing weeks", value: f2(avgAct), unit: "tons", sub: `${scoredTest.length} recorded weeks · 74–91`, icon: "check", tone: "green",
      tip: "Average of the recorded tons in the testing weeks used to check the model. Shown for comparison with the forecast." });
  const cwi = currentForecastIndex();
  $("fcBody").innerHTML = forecast.map((r, i) => `<tr class="${i === cwi ? "hl" : ""}"><td><b>Week ${r.weekNo}</b></td><td>${fmtDate(r.date)}</td>
    <td class="r"><b>${f2(r.value)}</b></td><td class="r">${f2(r.lower)}</td><td class="r">${f2(r.upper)}</td><td>${r.location}</td><td>${forecastStatus(i, cwi)}</td></tr>`).join("");
}
const whiskerPlugin = {
  id: "whiskers",
  afterDatasetsDraw(chart, _, o) {
    if (!o || !o.rows) return;
    const meta = chart.getDatasetMeta(0), y = chart.scales.y, ctx = chart.ctx;
    ctx.save(); ctx.strokeStyle = css("--blue-ink"); ctx.lineWidth = 1.8;
    ctx.font = "600 11.5px Plus Jakarta Sans, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = css("--ink");
    o.rows.forEach((r, i) => {
      const b = meta.data[i]; if (!b) return;
      ctx.fillText(f2(r.value), b.x, y.getPixelForValue(r.upper) - 6);
      const yl = y.getPixelForValue(r.lower), yh = y.getPixelForValue(r.upper), cap = 7;
      ctx.beginPath(); ctx.moveTo(b.x, yl); ctx.lineTo(b.x, yh);
      ctx.moveTo(b.x - cap, yl); ctx.lineTo(b.x + cap, yl); ctx.moveTo(b.x - cap, yh); ctx.lineTo(b.x + cap, yh); ctx.stroke();
    });
    ctx.restore();
  }
};
function fcChart(cv) {
  const cwi = currentForecastIndex();
  return new Chart(cv, {
    type: "bar",
    data: { labels: forecast.map((r, i) => i === cwi ? [`W${r.weekNo}`, "Current"] : `W${r.weekNo}`),
      datasets: [{ label: "Forecast", data: forecast.map(r => r.value), backgroundColor: forecast.map((_, i) => i === cwi ? css("--blue-strong") : css("--blue")),
        borderRadius: 8, borderSkipped: false, maxBarThickness: 46, categoryPercentage: .72 }] },
    options: baseOpts({ interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false }, whiskers: { rows: forecast },
        tooltip: tooltip({ callbacks: {
          title: (i) => { const r = forecast[i[0].dataIndex]; return `Week ${r.weekNo} · ${fmtDate(r.date)}${i[0].dataIndex === cwi ? " · Current week" : ""}`; },
          label: (i) => { const r = forecast[i.dataIndex]; return [`Forecast: ${f2(r.value)} t`, `95% range: ${f2(r.lower)} – ${f2(r.upper)} t`]; } } }) },
      scales: scales({ yTitle: "Tons", xTitle: "Forecast week", yMax: 14 }) }),
    plugins: [whiskerPlugin]
  });
}

// =====================================================================
// TRAINING DATA (weeks 1–73: what the model was fitted on)
// =====================================================================
const training = TRAIN_RAW.map(([weekNo, tons, fitted, isImputed]) => ({ weekNo, date: records[weekNo - 1].date, tons, fitted, imputed: isImputed, abs: Math.abs(tons - fitted) }));
const TRAIN_DOC = [["Recorded weeks", 56, 2.027799242696802, 55.0803965225392], ["Imputed weeks", 17, 1.1155887055422142, 72.26324242161954], ["All training weeks", 73, 1.8153666518525828, 58.73845548836662]];
function fitOf(rows) { const a = rows.reduce((s, r) => s + r.abs, 0), t = rows.reduce((s, r) => s + r.tons, 0); return [rows.length, a / rows.length, 100 - a / t * 100]; }
function renderTraining() {
  const rec = training.filter(r => !r.imputed), imp = training.filter(r => r.imputed), sets = [rec, imp, training];
  sets.forEach((rows, i) => { const [n, mae, acc] = fitOf(rows), d = TRAIN_DOC[i];
    if (n !== d[1] || Math.abs(mae - d[2]) > 1e-6 || Math.abs(acc - d[3]) > 1e-6) console.warn(`Training fit differs for ${d[0]}: documented MAE ${d[2]}, computed ${mae}`); });
  const tot = training.reduce((s, r) => s + r.tons, 0);
  const A = EVAL.all;
  $("trKpis").innerHTML =
    kpi({ label: "Training · 80%", value: training.length, unit: "weeks", sub: "Weeks 1–73", icon: "cal" }) +
    kpi({ label: "Testing · 20%", value: testWeeks.length, unit: "weeks", sub: `Weeks 74–91 · ${A.n} scored`, icon: "split" }) +
    kpi({ label: "Test Accuracy", value: f2(A.accuracy), unit: "%", sub: `Total accuracy ${f2(A.totalAcc)}%`, icon: "target", cls: "feature" }) +
    kpi({ label: "Test MAE / RMSE", value: `${f2(A.mae)} / ${f2(A.rmse)}`, unit: "t", sub: `Forecast ${f2(A.fcTotal)} t vs actual ${f2(A.actTotal)} t`, icon: "ruler" });
  renderTestReport();
  $("trFitBody").innerHTML = TRAIN_DOC.map((d, i) => `<tr class="${i === 2 ? "total" : ""}"><td><b>${d[0]}</b></td><td class="r">${d[1]}</td><td class="r">${f2(d[2])}</td><td class="r"><b>${f2(d[3])}%</b></td></tr>`).join("");
  $("trLegend").innerHTML = legendList([["background:var(--green)", "Recorded", `${rec.length} weeks`], ["background:var(--yellow)", "Imputed", `${imp.length} weeks`]]);
}
function trChart(cv) {
  return new Chart(cv, {
    data: { labels: training.map(r => "W" + r.weekNo), datasets: [
      { type: "line", label: "Model fit", data: training.map(r => r.fitted), borderColor: css("--blue-strong"), borderWidth: 2.2, pointRadius: 0, tension: .2, order: 0 },
      { type: "bar", label: "Tons", data: training.map(r => r.tons), backgroundColor: training.map(r => r.imputed ? css("--yellow") : css("--green")), borderRadius: 3, categoryPercentage: .85, barPercentage: .9, order: 1 }] },
    options: baseOpts({ plugins: { legend: { display: false }, tooltip: tooltip() },
      scales: scales({ yTitle: "Tons", xTitle: "Week", xTicks: { maxTicksLimit: 13, autoSkip: true, maxRotation: 0 } }) })
  });
}
function trDonut(cv) {
  const imp = training.filter(r => r.imputed).length;
  return new Chart(cv, { type: "doughnut",
    data: { labels: ["Recorded", "Imputed"], datasets: [{ data: [training.length - imp, imp], backgroundColor: [css("--green"), css("--yellow")], borderColor: css("--card"), borderWidth: 3 }] },
    options: baseOpts({ cutout: "66%", plugins: { legend: { display: false }, tooltip: tooltip() } }) });
}

// =====================================================================
// WASTE RECORDS (filters, pagination, CSV)
// =====================================================================
const PAGE_SIZE = 15;
let recPage = 1, recRows = records;
function filteredRecords() {
  const q = $("fSearch").value.trim().toLowerCase(), from = $("fFrom").value, to = $("fTo").value, st = $("fStatus").value;
  const wf = $("fWeekFrom").value === "" ? 1 : +$("fWeekFrom").value, wt = $("fWeekTo").value === "" ? 91 : +$("fWeekTo").value;
  return records.filter(r => {
    if (from && r.date < from) return false;
    if (to && r.date > to) return false;
    if (r.weekNo < wf || r.weekNo > wt) return false;
    if (st && r.status !== st) return false;
    if (q) {
      const hay = [`week ${r.weekNo}`, `w${r.weekNo}`, String(r.weekNo), r.date, fmtDate(r.date), r.status, r.method, r.tons == null ? "" : f2(r.tons)].join(" ").toLowerCase();
      if (!hay.includes(q.replace(/^week\s*/, "week "))) return false;
    }
    return true;
  });
}
function renderLatest() {
  $("recLatest").innerHTML = records.slice(-5).reverse().map(r => `<tr class="${r.status}"><td><b>Week ${r.weekNo}</b></td><td>${fmtDate(r.date)}</td>
    <td class="r vol">${r.tons == null ? '<span class="muted">Not available</span>' : `<b>${f2(r.tons)}</b>`}</td><td>${badgeFor(r)}</td><td>${r.location}</td></tr>`).join("");
}
function renderRecords(resetPage = true) {
  recRows = filteredRecords(); if (resetPage) recPage = 1;
  const pages = Math.max(1, Math.ceil(recRows.length / PAGE_SIZE)); recPage = Math.min(recPage, pages);
  const slice = recRows.slice((recPage - 1) * PAGE_SIZE, recPage * PAGE_SIZE);
  $("recBody").innerHTML = slice.length ? slice.map(r => `<tr class="${r.status}">
      <td><b>Week ${r.weekNo}</b></td>
      <td>${fmtDate(r.date)}</td>
      <td class="r vol">${r.tons == null ? '<span class="muted">Not available</span>' : `<b>${f2(r.tons)}</b>`}${r.dataNote ? ' <span class="badge warn plain">Source blank</span>' : ""}</td>
      <td>${badgeFor(r)}</td><td>${r.method || '<span class="muted">—</span>'}</td><td>${r.location}</td></tr>`).join("")
    : `<tr><td colspan="6" class="empty">${$("fStatus").value === "missing" ? "No missing weeks — all 18 gaps were imputed." : "No records match these filters."}</td></tr>`;
  const c = { recorded: 0, imputed: 0, missing: 0 }; recRows.forEach(r => c[r.status]++);
  $("recCount").textContent = `(${recRows.length} of 91)`;
  $("exportRecBtn").disabled = !recRows.length;
  const btn = (p, label, aria, dis = false, cur = false) => `<button type="button" data-p="${p}" ${dis ? "disabled" : ""} ${cur ? 'aria-current="page"' : ""} aria-label="${aria}">${label}</button>`;
  let html = `<span class="info">Showing ${recRows.length ? (recPage - 1) * PAGE_SIZE + 1 : 0}–${Math.min(recPage * PAGE_SIZE, recRows.length)} of ${recRows.length}</span>`;
  html += btn(recPage - 1, "‹", "Previous page", recPage === 1);
  for (let p = 1; p <= pages; p++) html += btn(p, p, `Page ${p}`, false, p === recPage);
  html += btn(recPage + 1, "›", "Next page", recPage === pages);
  $("pager").innerHTML = html;
}
$("pager").addEventListener("click", (e) => { const b = e.target.closest("button[data-p]"); if (!b || b.disabled) return; recPage = +b.dataset.p; renderRecords(false); });
["fSearch", "fFrom", "fTo", "fWeekFrom", "fWeekTo", "fStatus"].forEach(id => $(id).addEventListener("input", () => renderRecords()));
$("clearBtn").addEventListener("click", () => {
  ["fSearch", "fFrom", "fTo", "fWeekFrom", "fWeekTo", "fStatus"].forEach(id => { $(id).value = ""; });
  renderRecords(); toast("Filters cleared — showing all 91 weeks");
});

function downloadCSV(rows, name) {
  const csv = "﻿" + rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const a = document.createElement("a"), url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Exported ${rows.length - 1} rows to ${name}`);
}
$("exportRecBtn").addEventListener("click", () => recRows.length && downloadCSV(
  [["Week", "Date", "Waste volume (tons)", "Data status", "Imputation method", "Location", "Note"],
    ...recRows.map(r => [r.weekNo, r.date, r.tons ?? "", r.status === "recorded" ? "Recorded" : r.status === "imputed" ? "Imputed" : "Missing", r.method, r.location, [r.dateNote && "Irregular date: " + r.dateNote, r.dataNote].filter(Boolean).join(" | ")])],
  "waves-weekly-records.csv"));
$("exportFcBtn").addEventListener("click", () => { const cwi = currentForecastIndex(); downloadCSV(
  [["Week", "Date", "Forecast (tons)", "Lower 95%", "Upper 95%", "Location", "Status"], ...forecast.map((r, i) => [r.weekNo, r.date, r.value, r.lower, r.upper, r.location, forecastStatusText(i, cwi)])],
  "waves-12-week-forecast.csv"); });

// =====================================================================
// ACCURACY PAGE
// =====================================================================
let accScope = "h12";
const scopeRows = () => accScope === "h12" ? h12Weeks : testWeeks;
function renderAccuracy() {
  const e = EVAL[accScope];
  $("accKpis").innerHTML =
    kpi({ label: "Accuracy", value: f2(e.accuracy), unit: "%", sub: `${e.label} · ${e.n} weeks scored`, icon: "target", cls: "feature", tip: "100 − total absolute error ÷ total actual tons × 100." }) +
    kpi({ label: "MAE", value: f2(e.mae), unit: "tons", sub: "Average weekly error", icon: "ruler", tip: "Mean Absolute Error over the scored weeks." }) +
    kpi({ label: "RMSE", value: f2(e.rmse), unit: "tons", sub: "Penalizes big errors", icon: "wave", tip: "Root Mean Squared Error over the scored weeks." }) +
    kpi({ label: "Total accuracy", value: f2(e.totalAcc), unit: "%", sub: `Forecast ${f2(e.fcTotal)} t vs actual ${f2(e.actTotal)} t`, icon: "sum", tip: "How close the summed forecast is to the summed actual tons over the period." });
  $("dirCenter").textContent = e.n;
  $("dirLegend").innerHTML = legendList([
    ["background:var(--blue-strong)", "Forecast too high (overestimated)", `${e.tooHigh} weeks`],
    ["background:var(--blue)", "Forecast too low (underestimated)", `${e.tooLow} weeks`]]);
  $("accBody").innerHTML = scopeRows().map(w => `<tr class="${w.imputed ? "imputed" : ""}">
      <td><b>Week ${w.weekNo}</b></td><td>${fmtDate(w.date)}</td>
      <td class="r vol">${f2(w.actual)}${w.imputed ? " (est.)" : ""}</td><td class="r">${f2(w.forecast)}</td>
      <td class="r">${w.diff > 0 ? "+" : ""}${f2(w.diff)}</td><td class="r">${f2(w.abs)}</td>
      <td class="r"><b>${w.scored ? f2(w.acc) + "%" : "—"}</b></td><td>${w.inside ? "Yes" : "No"}</td>
      <td>${w.imputed ? '<span class="badge imp">Imputed · not scored</span>' : w.diff < 0 ? OVER : UNDER}</td></tr>`).join("")
    + `<tr class="total"><td colspan="5">${e.label} · ${e.n} scored weeks</td><td class="r">MAE ${f2(e.mae)}</td><td class="r">${f2(e.accuracy)}%</td><td colspan="2">RMSE ${f2(e.rmse)} t</td></tr>`;
}
function accChart(cv) {
  const rows = scopeRows();
  return new Chart(cv, {
    data: { labels: rows.map(w => "W" + w.weekNo), datasets: [
      { type: "line", label: "Upper 95%", data: rows.map(w => w.hi), borderWidth: 0, pointRadius: 0, fill: "+1", backgroundColor: css("--blue-soft"), order: 3 },
      { type: "line", label: "Lower 95%", data: rows.map(w => w.lo), borderWidth: 0, pointRadius: 0, fill: false, order: 3 },
      { type: "line", label: "Forecast", data: rows.map(w => w.forecast), borderColor: css("--blue-strong"), backgroundColor: css("--blue-strong"), borderWidth: 2.5, pointRadius: 3, pointStyle: "rectRounded", order: 1 },
      { type: "bar", label: "Actual", data: rows.map(w => w.actual), backgroundColor: rows.map(w => w.imputed ? pattern(css("--yellow"), "stripes") : css("--green")),
        borderColor: rows.map(w => w.imputed ? css("--yellow-strong") : "transparent"), borderWidth: rows.map(w => w.imputed ? 1.5 : 0), borderRadius: 6, maxBarThickness: 30, order: 2 }
    ] },
    options: baseOpts({ interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false }, tooltip: tooltip({ filter: (i) => i.dataset.label !== "Lower 95%", callbacks: {
        title: (i) => { const w = rows[i[0].dataIndex]; return `Week ${w.weekNo} · ${fmtDate(w.date)}`; },
        label: (i) => { const w = rows[i.dataIndex];
          if (i.dataset.label === "Upper 95%") return `95% range: ${f2(w.lo)} – ${f2(w.hi)} t`;
          if (i.dataset.label === "Actual") return w.imputed ? `Imputed value: ${f2(w.actual)} t (estimate, not scored)` : `Actual (recorded): ${f2(w.actual)} t`;
          return `Forecast: ${f2(w.forecast)} t`; } } }) },
      scales: scales({ yTitle: "Tons", xTitle: "Testing week", yMax: 14 }) })
  });
}
function dirDonut(cv) {
  const e = EVAL[accScope];
  return new Chart(cv, { type: "doughnut",
    data: { labels: ["Forecast too high", "Forecast too low"], datasets: [{ data: [e.tooHigh, e.tooLow], backgroundColor: [css("--blue-strong"), pattern(css("--blue"), "stripes")], borderColor: css("--card"), borderWidth: 3 }] },
    options: baseOpts({ cutout: "66%", plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => `${i.label}: ${i.raw} of ${e.n} weeks` } }) } }) });
}
$("accSeg").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  accScope = b.dataset.v;
  $("accSeg").querySelectorAll("button").forEach(x => { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); });
  renderAccuracy(); draw("accChart", accChart); draw("dirDonut", dirDonut);
});

// =====================================================================
// ERROR ANALYSIS
// =====================================================================
function renderErrors() {
  const eb = DOC.errorBudget;
  const parts = [["seg-acc", eb.accuracy, "Accuracy"], ["seg-noise", eb.noise, "Week-to-week noise"], ["seg-level", eb.level, "Forecast level"]];
  $("segBar").setAttribute("aria-label", parts.map(p => `${p[2]} ${f1(p[1])} percent`).join(", ") + ", total 100 percent");
  $("segBar").innerHTML = parts.map(([c, v, l]) => `<div class="${c}" style="flex:${v}">${v >= 6 ? f1(v) + "%" : ""}</div>`).join("");
  $("segLegend").innerHTML = `<span><i class="sw" style="background:var(--green)"></i>Accuracy <b>${f1(eb.accuracy)}%</b></span>
    <span><i class="sw sw-rose-stripe"></i>Week-to-week noise <b>${f1(eb.noise)}%</b></span>
    <span><i class="sw sw-rose-strong"></i>Forecast level <b>${f1(eb.level)}%</b></span>
    <span class="eq">${f1(eb.accuracy)} + ${f1(eb.noise)} + ${f1(eb.level)} = ${f1(eb.accuracy + eb.noise + eb.level)}%</span>`;
  const card = (tone, label, v, text) => `<div class="card explain"><span class="badge ${tone} plain">${label}</span><p class="kpi-value">${f1(v)}<small>points</small></p><p>${text}</p></div>`;
  $("errExplain").innerHTML =
    card("ok", "Accuracy", eb.accuracy, "Points the model achieved (all testing weeks)") +
    card("err", "Week-to-week noise", eb.noise, "Points lost to weekly ups and downs") +
    card("err", "Forecast level", eb.level, "Points lost to the flat forecast sitting above 3.0 t");
  $("lostLegend").innerHTML = legendList(eb.kinds.map((k, i) => [`background:var(--pie${i + 1})`,
    `${k.kind} (${k.rule}) · ${k.weeks} weeks`, `${f1(k.lost)} pts · ${f1(k.lost / eb.lost * 100)}%`]));
  const sign = (v) => (v > 0 ? "+" : "") + f2(v);
  $("errBody").innerHTML = eb.kinds.map(k => `<tr><td><b>${k.kind}</b> <span class="muted">(${k.rule})</span></td><td class="r">${k.weeks}</td><td class="r">${f1(k.share)}%</td>
      <td class="r">${f2(k.noise)}</td><td class="r">${sign(k.level)}</td><td class="r"><b>${f2(k.lost)}</b></td></tr>`).join("")
    + `<tr class="total"><td>Total points lost</td><td class="r">17</td><td class="r">100%</td><td class="r">${f2(eb.noise)}</td><td class="r">${sign(eb.level)}</td><td class="r">${f2(eb.lost)}</td></tr>`;
  $("ceiling").innerHTML = `<span aria-hidden="true">ℹ</span><div><b>Flat-forecast ceiling:</b> <b>${f2(DOC.all.flat)}%</b> on 17 weeks, <b>${f2(DOC.h12.flat)}%</b> on the 12-week horizon. The model is ${f2(DOC.all.flat - eb.accuracy)} points below it.</div>`;

}
function lostPie(cv) {
  const k = DOC.errorBudget.kinds;
  return new Chart(cv, { type: "pie",
    data: { labels: k.map(r => r.kind), datasets: [{ data: k.map(r => r.lost), backgroundColor: [css("--pie1"), css("--pie2"), css("--pie3")], borderColor: css("--card"), borderWidth: 3 }] },
    options: baseOpts({ plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => `${i.label}: ${f2(i.raw)} points lost (${f1(i.raw / DOC.errorBudget.lost * 100)}%)` } }) } }) });
}
function errChart(cv) {
  const k = DOC.errorBudget.kinds;
  return new Chart(cv, { type: "bar",
    data: { labels: k.map(r => [r.kind, `(${r.rule})`]), datasets: [
      { label: "Week-to-week noise", data: k.map(r => r.noise), backgroundColor: pattern(css("--rose"), "stripes"), borderRadius: 6, maxBarThickness: 64 },
      { label: "Forecast level", data: k.map(r => r.level), backgroundColor: pattern(css("--rose-strong"), "dots"), borderRadius: 6, maxBarThickness: 64 }] },
    options: baseOpts({ plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => `${i.dataset.label}: ${i.raw > 0 ? "+" : ""}${f2(i.raw)} points`, footer: (i) => `Points lost: ${f2(k[i[0].dataIndex].lost)}` } }) },
      scales: scales({ yTitle: "Accuracy points lost", stacked: true, beginAtZero: false }) }) });
}

// =====================================================================
// IMPUTATION
// =====================================================================
function renderImputation() {
  const s = DOC.imputation, linTons = imputed.filter(r => r.method === "Linear interpolation").reduce((a, r) => a + r.tons, 0), maTons = s.estTons - linTons;
  $("impKpis").innerHTML =
    kpi({ label: "Imputed weeks", value: s.imputed, unit: "/ 91", sub: "No recorded value", icon: "dots", tone: "yellow", cls: "feature" }) +
    kpi({ label: "Share of weeks", value: f2(s.imputed / 91 * 100), unit: "%", sub: `${f2(recorded.length / 91 * 100)}% of weeks are recorded`, icon: "bar", tone: "yellow" }) +
    kpi({ label: "Linear interpolation", value: s.linear, unit: "weeks", sub: "Gaps of 1–2 weeks", icon: "log", tone: "yellow" }) +
    kpi({ label: "Moving average", value: s.movingAvg, unit: "weeks", sub: "Weeks 34–36 (3-week gap)", icon: "wave", tone: "yellow" }) +
    kpi({ label: "Total estimated volume", value: f2(s.estTons), unit: "tons", sub: `${f2(s.estTons / s.allTons * 100)}% of ${f2(s.allTons)} t in the complete series`, icon: "sum", tone: "yellow" });
  $("impLegend").innerHTML = legendList([
    ["background:var(--green)", "Recorded", `${recorded.length} weeks · ${f1(recorded.length / 91 * 100)}%`],
    ["background:var(--yellow)", "Linear interpolation", `${s.linear} weeks · ${f1(s.linear / 91 * 100)}%`],
    ["background:var(--yellow-strong)", "Moving average", `${s.movingAvg} weeks · ${f1(s.movingAvg / 91 * 100)}%`]]);
  $("impTonsCenter").textContent = f1(s.estTons / s.allTons * 100) + "%";
  $("impTonsLegend").innerHTML = legendList([
    ["background:var(--green)", "Recorded tons", `${f2(s.recordedTons)} t`],
    ["background:var(--yellow)", "Estimated · linear", `${f2(linTons)} t`],
    ["background:var(--yellow-strong)", "Estimated · moving avg.", `${f2(maTons)} t`]]);
  $("methodCards").innerHTML = DOC.methods.map(m => `<div class="card method">
      <div class="card-head"><span class="kpi-ico ico-yellow" aria-hidden="true">${m.key === "lin" ? ICONS.log : ICONS.wave}</span><div class="grow"><h3>${m.name}</h3><p class="muted">${m.used}</p></div>
        <span class="badge info plain">Imputation check</span></div>
      <p class="lead">${m.text}</p>
      <div class="method-stats"><div><span>Accuracy</span><b>${f1(m.accuracy)}%</b></div><div><span>MAE</span><b>${f2(m.mae)} t</b></div><div><span>RMSE</span><b>${f2(m.rmse)} t</b></div></div>
      <div class="meter" aria-hidden="true"><i style="width:${m.accuracy}%"></i></div>
      <p class="caption">Tested on ${m.tested} hidden values. ${m.detail}.</p></div>`).join("");
  $("impBody").innerHTML = imputed.map(r => `<tr class="imputed"><td><b>Week ${r.weekNo}</b></td><td>${fmtDate(r.date)}</td><td class="r vol">${f2(r.tons)}</td>
    <td>${r.method}</td><td>${r.usedWeeks.split(" ").join(", ")}</td><td><span class="badge imp">Imputed</span></td></tr>`).join("");
}
function impDonut(cv) {
  const s = DOC.imputation;
  return new Chart(cv, { type: "doughnut",
    data: { labels: ["Recorded", "Linear interpolation", "Moving average"], datasets: [{ data: [recorded.length, s.linear, s.movingAvg],
      backgroundColor: [css("--green"), css("--yellow"), pattern(css("--yellow-strong"), "stripes")], borderColor: css("--card"), borderWidth: 3 }] },
    options: baseOpts({ cutout: "66%", plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => `${i.label}: ${i.raw} weeks (${f1(i.raw / 91 * 100)}%)` } }) } }) });
}
function impTonsDonut(cv) {
  const s = DOC.imputation, lin = imputed.filter(r => r.method === "Linear interpolation").reduce((a, r) => a + r.tons, 0);
  return new Chart(cv, { type: "doughnut",
    data: { labels: ["Recorded tons", "Estimated · linear", "Estimated · moving average"], datasets: [{ data: [s.recordedTons, lin, s.estTons - lin],
      backgroundColor: [css("--green"), css("--yellow"), pattern(css("--yellow-strong"), "stripes")], borderColor: css("--card"), borderWidth: 3 }] },
    options: baseOpts({ cutout: "66%", plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => `${i.label}: ${f2(i.raw)} t (${f1(i.raw / s.allTons * 100)}%)` } }) } }) });
}
function winChart(cv) {
  const sel = 4;
  return new Chart(cv, { type: "line",
    data: { labels: WINDOW_RAW.map(w => `${w[0]} wk${w[0] > 1 ? "s" : ""}`), datasets: [
      { label: "All weeks", data: WINDOW_RAW.map(w => w[1]), borderColor: css("--blue-strong"), backgroundColor: css("--blue-strong"), borderWidth: 2.5, tension: .25,
        pointRadius: WINDOW_RAW.map(w => w[0] === sel ? 8 : 3.5), pointStyle: WINDOW_RAW.map(w => w[0] === sel ? "rectRot" : "circle") },
      { label: "Training weeks only", data: WINDOW_RAW.map(w => w[3]), borderColor: css("--green-strong"), backgroundColor: css("--green-strong"), borderWidth: 2.5, borderDash: [6, 4], tension: .25,
        pointRadius: WINDOW_RAW.map(w => w[0] === sel ? 8 : 3.5), pointStyle: WINDOW_RAW.map(w => w[0] === sel ? "rectRot" : "triangle") }] },
    options: baseOpts({ interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: {
        title: (i) => `${WINDOW_RAW[i[0].dataIndex][0]} known weeks on each side${WINDOW_RAW[i[0].dataIndex][0] === sel ? " · window used" : ""}`,
        label: (i) => { const w = WINDOW_RAW[i.dataIndex]; return i.datasetIndex === 0 ? `All weeks: MAE ${w[1].toFixed(3)} t · accuracy ${f2(w[2])}%` : `Training only: MAE ${w[3].toFixed(3)} t · accuracy ${f2(w[4])}%`; } } }) },
      scales: scales({ yTitle: "MAE (tons)", xTitle: "Window size", beginAtZero: false, yMin: 1.4, yMax: 2.3 }) }) });
}

// =====================================================================
// HISTORICAL DATA
// =====================================================================
function renderHistory() {
  const h = DOC.history, minR = recorded.find(r => r.tons === h.min), maxR = recorded.find(r => r.tons === h.max);
  $("histKpis").innerHTML =
    kpi({ label: "Recorded weeks", value: h.weeks, unit: "/ 91", sub: "18 imputed weeks left out", icon: "check", tone: "green", cls: "feature" }) +
    kpi({ label: "Mean", value: f2(h.mean), unit: "t", sub: "Per recorded week", icon: "bar", tone: "green" }) +
    kpi({ label: "Median", value: f2(h.median), unit: "t", sub: `Middle half: ${f2(h.q1)}–${f2(h.q3)} t`, icon: "split", tone: "green", tip: "Half of the recorded weeks were at or below this value. The mean is higher because of a few very large weeks." }) +
    kpi({ label: "Minimum", value: f2(h.min), unit: "t", sub: `Week ${minR.weekNo} · ${fmtDate(minR.date)}`, icon: "log", tone: "green" }) +
    kpi({ label: "Maximum", value: f2(h.max), unit: "t", sub: `Week ${maxR.weekNo} · ${fmtDate(maxR.date)}`, icon: "up", tone: "green" }) +
    kpi({ label: "Std. deviation", value: f2(h.sd), unit: "t", sub: "Spread around the mean", icon: "wave", tone: "green", tip: "How far weeks usually are from the mean. Large here because a few weeks were very big." });
  const mid = recorded.length - h.big - h.low;
  $("sizeLegend").innerHTML = legendList([
    ["background:var(--mint)", "2 t or less", `${h.low} weeks`],
    ["background:var(--green)", "More than 2 t, under 5 t", `${mid} weeks`],
    ["background:var(--green-strong)", "5 t or more", `${h.big} weeks`]]);
  $("outliers").innerHTML = recorded.filter(r => r.tons > h.limit).map(r => `<div class="outlier"><span class="wk">W${r.weekNo}</span>
    <div class="grow"><b>${f2(r.tons)} t</b><p>${fmtDate(r.date)} · ${f2(r.tons / h.median)}× the median</p></div></div>`).join("");
}
function histChart(cv) {
  const lim = DOC.history.limit;
  return new Chart(cv, { type: "line",
    data: { labels: records.map(r => "W" + r.weekNo), datasets: [
      { label: "Weekly tons", data: records.map(r => r.tons), borderColor: css("--gray"), borderWidth: 1.5, pointRadius: 0, tension: 0, order: 3, spanGaps: false },
      { label: "Recorded", data: records.map(r => r.status === "recorded" ? r.tons : null), showLine: false, pointRadius: 3.5, pointHoverRadius: 6, pointBackgroundColor: css("--green-strong"), pointBorderColor: css("--green-strong"), order: 1 },
      { label: "Imputed", data: records.map(r => r.status === "imputed" ? r.tons : null), showLine: false, pointStyle: "rectRot", pointRadius: 6, pointHoverRadius: 8, pointBackgroundColor: css("--yellow"), pointBorderColor: css("--yellow-strong"), pointBorderWidth: 1.5, order: 0 },
      { label: "Outlier limit", data: records.map(() => lim), borderColor: css("--rose-strong"), borderDash: [6, 5], borderWidth: 1.5, pointRadius: 0, order: 2 }] },
    options: baseOpts({ interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false }, tooltip: tooltip({ filter: (i) => i.datasetIndex === 1 || i.datasetIndex === 2, callbacks: {
        title: (i) => { const r = records[i[0].dataIndex]; return `Week ${r.weekNo} · ${fmtDate(r.date)}`; },
        label: (i) => { const r = records[i.dataIndex]; return r.status === "imputed" ? [`Imputed (estimate): ${f2(r.tons)} t`, r.method] : `Recorded: ${f2(r.tons)} t${r.tons > lim ? " · outlier" : ""}`; } } }) },
      scales: scales({ yTitle: "Tons", xTitle: "Week", xTicks: { maxTicksLimit: 14, autoSkip: true, maxRotation: 0 } }) }) });
}
function periodChart(cv) {
  const P = DOC.periods;
  return new Chart(cv, { type: "bar",
    data: { labels: P.map(p => [p.label, p.weeksRange]), datasets: [{ label: "Average tons per recorded week", data: P.map(p => p.mean), backgroundColor: css("--green"), borderRadius: 8, maxBarThickness: 70 }] },
    options: baseOpts({ plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { title: (i) => P[i[0].dataIndex].label,
      label: (i) => { const p = P[i.dataIndex]; return [`Average: ${f2(p.mean)} t`, `Median: ${f2(p.median)} t · Max: ${f2(p.max)} t`, `${p.big} weeks of 5 t or more`, `${p.n} recorded weeks`]; } } }) },
      scales: scales({ yTitle: "Average tons per week" }) }) });
}
function sizeDonut(cv) {
  const h = DOC.history, mid = recorded.length - h.big - h.low;
  return new Chart(cv, { type: "doughnut",
    data: { labels: ["2 t or less", "More than 2 t, under 5 t", "5 t or more"], datasets: [{ data: [h.low, mid, h.big], backgroundColor: [css("--mint"), css("--green"), css("--green-strong")], borderColor: css("--card"), borderWidth: 3 }] },
    options: baseOpts({ cutout: "66%", plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => `${i.label}: ${i.raw} weeks` } }) } }) });
}

// =====================================================================
// MODEL INFORMATION
// =====================================================================
function renderModel() {
  const m = DOC.model, lvl = Math.exp(DOC.params[0].train);
  $("modelKpis").innerHTML =
    kpi({ label: "Selected model", value: m.name, sub: "ARIMA with constant, log tons", icon: "model", cls: "feature", tip: "p = 0 (no autoregressive term), d = 0 (no differencing), q = 1 (one moving-average term)." }) +
    kpi({ label: "Transformation", value: "Log", sub: `Skewness ${f2(m.skewBefore)} → ${f2(m.skewAfter)}`, icon: "log", tip: "Taking the logarithm reduces the effect of a few very large weeks. Forecasts are converted back to tons." }) +
    kpi({ label: "Stationarity (ADF)", value: f2(m.adf), sub: `p ${pval(m.adfP)} · d = 0`, icon: "check", tone: "green", tip: "The Augmented Dickey-Fuller test checks whether the series has a stable average. p below 0.05 means it does." }) +
    kpi({ label: "Typical level", value: f2(lvl), unit: "t", sub: "Forecast settling level", icon: "wave", tip: "The constant converted back to tons. After the first week, the forecast stays at this level." });
  $("selSteps").innerHTML = `
    <li><b>Log transformation</b><p>Reduces the effect of very large weeks.</p></li>
    <li><b>Stationarity check</b><p>ADF ${f2(m.adf)}, p ${pval(m.adfP)} → d = 0.</p></li>
    <li><b>Nine candidates compared</b><p>All p and q from 0 to 2, scored by AIC on 73 weeks.</p></li>
    <li><b>Simplest model within 2 AIC points</b><p>${AIC_RAW.filter(a => a[2]).length} models qualified; ARIMA(0,0,1) has the lowest AIC (${f2(AIC_RAW[0][1])}).</p></li>
    <li><b>Checks and final fit</b><p>All checks passed; refitted on all 91 weeks.</p></li>`;
  $("paramBody").innerHTML = DOC.params.map(p => `<tr><td><b>${p.name}</b></td><td class="wrap muted">${p.meaning}</td>
    <td class="r">${p.train.toFixed(4)}${p.tons ? ` <span class="muted">(${f2(Math.exp(p.train))} t)</span>` : ""}</td><td class="r">${p.se.toFixed(4)}</td><td class="r">${pval(p.p)}</td>
    <td class="r">${p.final.toFixed(4)}${p.tons ? ` <span class="muted">(${f2(Math.exp(p.final))} t)</span>` : ""}</td></tr>`).join("");
  $("checks").innerHTML = DOC.checks.map(c => `<li><span class="ok-dot" aria-label="Passed">✓</span><div class="grow"><b>${c.name}</b><p>${c.what}</p></div><b class="val">${c.value}<small>${c.rule}</small></b></li>`).join("");
  const R = DOC.reliability, row = (name, [avg, lo, hi], note) => `<div class="rr"><div class="row"><span><b>${name}</b></span><b class="pct">${f2(avg)}%</b></div>
      <div class="track" role="img" aria-label="${name}: average ${f2(avg)} percent, lowest ${f2(lo)}, highest ${f2(hi)}"><i style="left:${lo}%;width:${hi - lo}%"></i><em style="left:${avg}%"></em></div>
      <div class="row small"><span>Lowest ${f2(lo)}%</span><span>${note}</span><span>Highest ${f2(hi)}%</span></div></div>`;
  $("reliab").innerHTML = row("Weekly accuracy", R.weekly, "average") + row("Accuracy of the 12-week total", R.total, "average") +
    `<div class="rr"><div class="row"><span><b>Likely 12-week total</b></span><b class="pct">${f2(R.rangeLow)}–${f2(R.rangeHigh)} t</b></div></div>`;
}
function aicChart(cv) {
  return new Chart(cv, { type: "bar",
    data: { labels: AIC_RAW.map(a => a[0]), datasets: [{ data: AIC_RAW.map(a => a[1]), backgroundColor: AIC_RAW.map((a, i) => i === 0 ? css("--blue-strong") : a[2] ? css("--blue") : css("--gray")), borderRadius: 6, maxBarThickness: 20 }] },
    options: baseOpts({ indexAxis: "y",
      plugins: { legend: { display: false }, tooltip: tooltip({ callbacks: { label: (i) => [`AIC ${f2(i.raw)} (+${f2(i.raw - AIC_RAW[0][1])} above the lowest)`, i.dataIndex === 0 ? "Selected" : AIC_RAW[i.dataIndex][2] ? "Within 2 points" : "More than 2 points above"] } }) },
      scales: { x: { ...scales({ yTitle: "AIC" }).y, min: 140, max: 150 }, y: { ...scales().x, ticks: { color: css("--muted"), font: font(12) } } } }) });
}
function relChart(cv) {
  return new Chart(cv, { type: "line",
    data: { labels: RELIABILITY_RAW.map(r => r[0]), datasets: [
      { label: "Weekly accuracy", data: RELIABILITY_RAW.map(r => r[3]), borderColor: css("--blue-strong"), backgroundColor: css("--blue-strong"), borderWidth: 2, pointRadius: 2.5, tension: .2 },
      { label: "12-week total accuracy", data: RELIABILITY_RAW.map(r => r[4]), borderColor: css("--green-strong"), backgroundColor: css("--green-strong"), borderDash: [6, 4], borderWidth: 2, pointRadius: 2.5, pointStyle: "triangle", tension: .2 }] },
    options: baseOpts({ interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: true, position: "bottom", labels: { color: css("--muted"), usePointStyle: true, boxHeight: 6, font: font(12) } },
        tooltip: tooltip({ callbacks: { title: (i) => { const r = RELIABILITY_RAW[i[0].dataIndex]; return `Fitted on weeks 1–${r[0]} · forecast weeks ${r[1].replace(" to ", "–")}`; }, label: (i) => `${i.dataset.label}: ${f2(i.raw)}%` } }) },
      scales: scales({ yTitle: "Accuracy (%)", xTitle: "Last week used for fitting", yMin: 0, yMax: 100 }) }) });
}

// =====================================================================
// NAVIGATION
// =====================================================================
const PAGES = {
  dashboard: { title: "Dashboard", desc: "", charts: () => draw("dashChart", dashChart) },
  training: { title: "Training Data", desc: "", charts: () => { draw("testChart", testChart); draw("trChart", trChart); draw("trDonut", trDonut); } },
  records: { title: "Waste Records", desc: "All 91 weekly records — recorded, imputed and missing values are marked", charts: () => {} },
  accuracy: { title: "Accuracy", desc: "How close the forecast was to the recorded tons in the testing weeks", charts: () => { draw("accChart", accChart); draw("dirDonut", dirDonut); } },
  errors: { title: "Error Analysis", desc: "Why the forecast is not 100% accurate — the 100 accuracy points split into parts", charts: () => { draw("lostPie", lostPie); draw("errChart", errChart); } },
  imputation: { title: "Imputation", desc: "How the 18 weeks without a recorded value were estimated", charts: () => { draw("impDonut", impDonut); draw("impTonsDonut", impTonsDonut); draw("winChart", winChart); } },
  history: { title: "Historical Data", desc: "Recorded weekly waste from February 2025 to October 2026", charts: () => { draw("histChart", histChart); draw("periodChart", periodChart); draw("sizeDonut", sizeDonut); } },
  model: { title: "Model Information", desc: "The ARIMA model, how it was chosen, and how it was checked", charts: () => { draw("aicChart", aicChart); draw("relChart", relChart); draw("fcChart", fcChart); } },
  settings: { title: "Settings", desc: "Display preferences for this browser", charts: () => {} }
};
let currentPage = "dashboard";
function drawCharts() { destroyAll(); PAGES[currentPage].charts(); }
function showPage(page, { focus = true } = {}) {
  if (!PAGES[page]) page = "dashboard";
  currentPage = page;
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === "page-" + page));
  document.querySelectorAll(".nav-item[data-page]").forEach(b => { const on = b.dataset.page === page; b.classList.toggle("active", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  $("pageTitle").textContent = PAGES[page].title;
  document.title = `${PAGES[page].title} · W.A.V.E.S.`;
  if (location.hash !== "#" + page) history.replaceState(null, "", "#" + page);
  closeNav(); drawCharts(); window.scrollTo(0, 0);
  if (focus) $("main").focus({ preventScroll: true });
}
document.querySelectorAll(".nav-item[data-page]").forEach(b => b.addEventListener("click", () => showPage(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", (e) => { e.preventDefault(); showPage(b.dataset.goto); }));
window.addEventListener("hashchange", () => { const p = location.hash.slice(1); if (p !== currentPage && PAGES[p]) showPage(p); });

// mobile navigation
const mobile = matchMedia("(max-width: 900px)");
function openNav() { document.body.classList.add("nav-open"); $("scrim").hidden = false; $("menuBtn").setAttribute("aria-expanded", "true"); $("sidebar").querySelector(".nav-item.active")?.focus(); }
function closeNav() { if (!document.body.classList.contains("nav-open")) return; document.body.classList.remove("nav-open"); $("scrim").hidden = true; $("menuBtn").setAttribute("aria-expanded", "false"); }
$("menuBtn").addEventListener("click", () => document.body.classList.contains("nav-open") ? closeNav() : openNav());
$("scrim").addEventListener("click", closeNav);
mobile.addEventListener("change", () => { closeNav(); setTimeout(drawCharts, 60); });

// logout with confirmation
let lastFocus = null;
function openLogout() { lastFocus = document.activeElement; $("logoutModal").hidden = false; $("logoutCancel").focus(); }
function closeLogout() { $("logoutModal").hidden = true; lastFocus?.focus(); }
$("logoutBtn").addEventListener("click", openLogout);
$("logoutCancel").addEventListener("click", closeLogout);
$("logoutModal").addEventListener("click", (e) => { if (e.target === $("logoutModal")) closeLogout(); });
$("logoutModal").addEventListener("keydown", (e) => {
  if (e.key === "Tab") { const f = [$("logoutCancel"), $("logoutConfirm")], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
});
$("logoutConfirm").addEventListener("click", () => {
  destroyAll();
  document.body.innerHTML = `<main class="signed-out"><span class="brand-mark" aria-hidden="true">${ICONS.wave}</span><h1>W.A.V.E.S.</h1><p>You have been logged out.</p><button class="btn primary" id="signInAgain">Sign in again</button></main>`;
  document.getElementById("signInAgain").addEventListener("click", () => { location.hash = ""; location.reload(); });
  document.getElementById("signInAgain").focus();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("logoutModal")?.hidden) closeLogout(); else closeNav();
});

// =====================================================================
// THEME + SIDEBAR COLLAPSE (saved with localStorage, same keys as before)
// =====================================================================
const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
function applyTheme(theme, redraw = true) {
  document.documentElement.setAttribute("data-theme", theme);
  store.set("waves-theme", theme);
  $("themeSwitch").checked = theme === "dark";
  $("themeBtn").setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  if (redraw) drawCharts();
}
$("themeBtn").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
$("themeSwitch").addEventListener("change", (e) => applyTheme(e.target.checked ? "dark" : "light"));
function setCollapsed(on, redraw = true) {
  document.body.classList.toggle("collapsed", on);
  $("compactSwitch").checked = on;
  $("collapseBtn").setAttribute("aria-pressed", on); $("collapseBtn").setAttribute("aria-label", on ? "Expand sidebar" : "Collapse sidebar");
  document.querySelectorAll(".nav-item").forEach(b => on ? b.setAttribute("aria-label", b.dataset.label) : b.removeAttribute("aria-label"));
  store.set("waves-compact", on ? "1" : "0");
  if (redraw) setTimeout(drawCharts, 220);
}
$("collapseBtn").addEventListener("click", () => setCollapsed(!document.body.classList.contains("collapsed")));
$("compactSwitch").addEventListener("change", (e) => setCollapsed(e.target.checked));

// =====================================================================
// INIT
// =====================================================================
verifyData();
renderDashboard(); renderTraining(); renderForecast(); renderLatest(); renderRecords(); renderAccuracy(); renderErrors(); renderImputation(); renderHistory(); renderModel();
setCollapsed(store.get("waves-compact") === "1", false);
applyTheme(store.get("waves-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), false);
showPage(location.hash.slice(1) || "dashboard", { focus: false });
let resizeTimer;
window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => Object.values(charts).forEach(c => c.resize()), 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => drawCharts());
