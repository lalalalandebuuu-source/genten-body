// ============================================================
// EXERCISE DATABASE
// ============================================================
export const DEFAULT_EXERCISES = {
  deadhang:{id:"deadhang",name:"デッドハング（両手）",category:"climbing",categoryLabel:"クライミング",setup:"懸垂バーを肩幅より少し広めに順手で握り、足を床から離してぶら下がります。",motion:["肩甲骨を少し下げ（首を長く保つ意識）、広背筋に軽くテンションをかけます。","指定された時間耐えます。"],errors:"肩がすくんで首が埋まる状態はNG。肩甲骨を下制し首を長く保つ。",purpose:"腱再適応、グリップ耐性"},
  eccentric_pullup:{id:"eccentric_pullup",name:"エキセントリック懸垂",category:"climbing",categoryLabel:"クライミング",setup:"ジャンプまたは台でトップポジションに移動。",motion:["トップから5秒かけてゆっくり下ろす。","「上げる」のではなく「下ろす」に全集中。"],errors:"途中で落下するように下りるのはNG。5秒間一定速度で制御。",purpose:"神経-筋再学習、腱強化（Stanish & Curwin理論）"},
  towel_hang:{id:"towel_hang",name:"タオル・デッドハング",category:"climbing",categoryLabel:"クライミング",setup:"懸垂バーにタオル2本を掛け、両端を握ります。",motion:["足を床から離しぶら下がる。","肩甲骨を下げ広背筋にテンションをかけ保持。"],errors:"指先だけで耐えず手のひら全体で握る。",purpose:"オープンハンド・ピンチ力強化"},
  towel_french:{id:"towel_french",name:"タオル・フレンチ・プルアップ",category:"climbing",categoryLabel:"クライミング",setup:"タオル2本を掛け両手で強く握る。",motion:["顎がバー上で3秒静止。","肘90度で3秒静止。","肘120度で3秒静止。","一番下まで下降。"],errors:"静止中に肩がすくむのはNG。肩甲骨を下方に押し込む。",purpose:"ロックオフ強化（3段階アイソメトリック）"},
  scapular_pullup:{id:"scapular_pullup",name:"スキャプラー・プルアップ",category:"climbing",categoryLabel:"クライミング",setup:"順手でぶら下がり（デッドハング）。",motion:["肘を完全に伸ばしたまま肩甲骨の下制だけで体を引き上げ。","1〜2秒静止して戻す。"],errors:"肘が曲がると目的が果たせない。肩甲骨の動きだけで上下。",purpose:"肩甲骨コントロール"},
  supported_1hand:{id:"supported_1hand",name:"片手サポートハング",category:"climbing",categoryLabel:"クライミング",setup:"片手でバーを持ち、もう一方で手首を握ってサポート。",motion:["メインの手でバーを握りサポート手で手首を掴む。","足を浮かせ指定時間保持。左右交互。"],errors:"肩がすくむのはNG。メインの手に意識集中。",purpose:"片手懸垂への段階的準備"},
  pullup:{id:"pullup",name:"懸垂（順手）",category:"climbing",categoryLabel:"クライミング",setup:"肩幅より少し広めに順手で握る。",motion:["デッドハングから顎がバーを超えるまで引き上げ。","肩甲骨を寄せ下げる意識で。","2秒かけて下ろす。"],errors:"反動（キッピング）禁止。顎を無理に突き出さない。",purpose:"上肢プル筋力の基本"},
  weighted_pullup:{id:"weighted_pullup",name:"加重懸垂",category:"climbing",categoryLabel:"クライミング",setup:"バンドでDBを腰に固定、またはバックパックに重りを入れて実施。",motion:["通常の懸垂と同じフォーム。","加重状態でフルレンジを維持。"],errors:"加重で可動域が狭まるのはNG。フルレンジ優先。",purpose:"最大筋力向上"},
  goblet_squat:{id:"goblet_squat",name:"ゴブレットスクワット",category:"tactical",categoryLabel:"タクティカル",setup:"DBを胸の前で両手で保持、足を肩幅に。",motion:["太ももが床と平行になるまでしゃがむ。","かかとで押して立ち上がる。"],errors:"膝が内側に入るのはNG。膝は常につま先方向。",purpose:"下半身基礎筋力"},
  sl_rdl:{id:"sl_rdl",name:"片脚RDL",category:"tactical",categoryLabel:"タクティカル",setup:"片足を浮かせて立つ。Phase0は自重、Phase1以降はDB保持。",motion:["股関節を支点に上半身を前傾。","浮かせた足を後ろへ伸ばす。","裏ももストレッチ→臀部収縮で戻る。"],errors:"骨盤が開く（おへそが横を向く）のはNG。",purpose:"後方チェーン、バランス"},
  bulgarian_split:{id:"bulgarian_split",name:"ブルガリアンスプリットSQ",category:"tactical",categoryLabel:"タクティカル",setup:"後ろ足をベンチに乗せ、前足でバンドを踏み首に掛ける。DB保持。",motion:["前足のかかとに重心を置き太ももが平行になるまで下降。","かかとで押して立ち上がる。"],errors:"膝のニーイン厳禁。膝は中指・薬指の方向へ。",purpose:"片脚筋力、不整地対応"},
  suitcase_march:{id:"suitcase_march",name:"スーツケースマーチ",category:"tactical",categoryLabel:"タクティカル",setup:"片手にDB、背筋を伸ばして立つ。",motion:["体が傾かないよう体幹に力を入れる。","太ももが平行になるまで交互に高く上げて足踏み。"],errors:"肩の高さが変わる・体が揺れるのは体幹が抜けている。",purpose:"体幹安定、片側運搬能力"},
  single_leg_balance:{id:"single_leg_balance",name:"片脚立ち閉眼",category:"tactical",categoryLabel:"タクティカル",setup:"片脚で立ち目を閉じる。",motion:["可能な限り保持。左右記録。"],errors:"軸足がずれたら終了。",purpose:"固有受容覚"},
  pistol_squat:{id:"pistol_squat",name:"ピストルスクワット（補助付き）",category:"tactical",categoryLabel:"タクティカル",setup:"支柱を軽く持ち片脚で立つ。反対の脚を前に伸ばす。",motion:["支柱の補助を使いながら片脚でフルデプスまでしゃがむ。","片脚で立ち上がる。"],errors:"膝が内側に入るのはNG。補助を徐々に減らす。",purpose:"片脚最大筋力"},
  hanging_knee_raise:{id:"hanging_knee_raise",name:"ハンギング・ニーレイズ",category:"core",categoryLabel:"体幹",setup:"懸垂バーにぶら下がる。肩甲骨下制。",motion:["骨盤後傾で膝を胸へ引き上げ。","トップ1秒停止→ゆっくり下ろす。"],errors:"スイングはNG。腹筋で骨盤を丸める意識。",purpose:"体幹-股関節屈曲連動"},
  hanging_leg_raise:{id:"hanging_leg_raise",name:"ハンギング・レッグレイズ",category:"core",categoryLabel:"体幹",setup:"懸垂バーにぶら下がる。体が揺れないように。",motion:["反動なしで両脚を床と平行まで上げる。","トップ1秒停止→ゆっくり下ろす。"],errors:"脚の付け根でなく腹筋で骨盤後傾して持ち上げる。",purpose:"体幹出力"},
  deadbug_band:{id:"deadbug_band",name:"デッドバグ（バンド負荷）",category:"core",categoryLabel:"体幹",setup:"仰向け。頭上からバンドを引きテンション維持。膝股関節90度。",motion:["腰で床を潰しながら片足ずつ伸ばす。","左右交互。"],errors:"腰が浮いて反り腰になるのは絶対NG。",purpose:"腹圧強化、抗伸展"},
  band_pullapart:{id:"band_pullapart",name:"バンド・プルアパート",category:"core",categoryLabel:"体幹",setup:"バンドを肩幅に持ち腕を前に伸ばす。",motion:["両手を左右に開きバンドを伸ばす。","肩甲骨を寄せ2秒保持。"],errors:"腰が反る・肩がすくむのはNG。",purpose:"肩甲骨後退・拮抗筋強化"},
  band_facepull:{id:"band_facepull",name:"バンド・フェイスプル",category:"core",categoryLabel:"体幹",setup:"顔の高さにバンド固定。両端を持ちテンションをかける。",motion:["両手を顔に向かって引き寄せ肘を高く上げる。","肩甲骨の間を収縮させ1秒静止。"],errors:"腰が反る・首が前に出るのはNG。",purpose:"肩の障害予防"},
  lsit:{id:"lsit",name:"Lシット",category:"core",categoryLabel:"体幹",setup:"床に手をつき、または懸垂バーにぶら下がる。",motion:["脚を床と平行に持ち上げ保持。"],errors:"背中が丸まるのはNG。",purpose:"体幹・腸腰筋の等尺性筋力"},
  thoracic_rotation:{id:"thoracic_rotation",name:"胸椎回旋ストレッチ",category:"mobility",categoryLabel:"モビリティ",setup:"四つ這い。片手を頭の後ろに。",motion:["肘を反対の肘に下ろす。","天井に向かって大きく開く。2秒保持。"],errors:"腰が回旋するのはNG。胸椎だけを動かす。",purpose:"胸椎伸展・回旋改善"},
  figure4_stretch:{id:"figure4_stretch",name:"4の字ストレッチ",category:"mobility",categoryLabel:"モビリティ",setup:"仰向け。片足の足首を反対の膝上に。",motion:["太ももを抱えて胸に引き寄せ30秒保持。","右側は痛みの出ない範囲で。"],errors:"腰が床から浮くのはNG。",purpose:"股関節外旋改善"},
  hip_9090:{id:"hip_9090",name:"90/90ヒップスイッチ",category:"mobility",categoryLabel:"モビリティ",setup:"床で両膝90度。前脚を前、後脚を横に。",motion:["お尻を離さず左右に脚を倒し替え。"],errors:"背中が丸まるのはNG。上半身は垂直。",purpose:"股関節回旋の動的改善"},
  cossack_squat:{id:"cossack_squat",name:"コサックスクワット",category:"mobility",categoryLabel:"モビリティ",setup:"足を肩幅2倍に開く。支柱で補助。",motion:["片側に深くしゃがみ、反対の脚を伸ばす。","かかとを接地したまま左右交互。"],errors:"かかとが浮く場合は足幅を広げるか深さを浅く。",purpose:"足関節・股関節の柔軟性"},
  pnf_hamstring:{id:"pnf_hamstring",name:"PNFハムストリングストレッチ",category:"mobility",categoryLabel:"モビリティ",setup:"仰向け。足裏にタオル。膝を伸ばす。",motion:["タオルを引き伸びを感じる位置で止める。","脚を下ろす力20〜30%で5秒間押し合い。","脱力してさらに深くストレッチ。3〜4回繰り返す。"],errors:"収縮時に息を止めない。膝が曲がると効果減。",purpose:"ハムストリングス柔軟性（PNF理論）"},
  calf_eccentric:{id:"calf_eccentric",name:"ふくらはぎエキセントリック",category:"mobility",categoryLabel:"モビリティ",setup:"段差につま先を乗せ、かかとを空中に。",motion:["両足でかかとを上げる。","片足で3秒かけて下ろす。"],errors:"急激に下ろすのはNG。3秒で制御。",purpose:"下腿三頭筋の伸張性改善"},
  wall_slide:{id:"wall_slide",name:"ウォールスライド",category:"mobility",categoryLabel:"モビリティ",setup:"壁に背中をつけて立つ。両腕W字で肘と手の甲を壁に。",motion:["壁につけたまま腕を頭上へスライド。","上がるところまで上げ3秒保持。"],errors:"腰が壁から離れるのはNG。腕が浮くのもNG。",purpose:"肩甲骨上方回旋、胸椎伸展"},
  deep_squat_hold:{id:"deep_squat_hold",name:"ディープスクワットホールド",category:"mobility",categoryLabel:"モビリティ",setup:"足を肩幅、つま先少し外。支柱OK。",motion:["かかと接地のまま深くしゃがみ30秒保持。"],errors:"かかとが浮く・背中丸まるのはNG。",purpose:"足関節・股関節の総合可動域"},
  reverse_wrist_curl:{id:"reverse_wrist_curl",name:"リバース・リストカール",category:"forearm",categoryLabel:"前腕",setup:"順手でDB。前腕を太ももに固定し手首だけ空中に。",motion:["手首を下へ曲げ、上に反らせる。","トップ1秒静止。低重量・高回数。"],errors:"前腕が太ももから浮くのはNG。手首関節のみ。",purpose:"伸筋群強化・障害予防"},
  wide_pinch:{id:"wide_pinch",name:"DBワイドピンチホールド",category:"forearm",categoryLabel:"前腕",setup:"DBを床に立て、重り部分を上から指を大きく開いて掴む。",motion:["ピンチ力だけで持ち上げ保持。"],errors:"指を引っ掛けずに指の腹で挟み込む。足の上に落とさない。",purpose:"ピンチ力・スローパー対応力"},
  towel_gather:{id:"towel_gather",name:"タオル・ギャザー",category:"foot",categoryLabel:"足指",setup:"裸足。タオルを床に広げ足を乗せる。",motion:["足指5本でタオルを掴み手繰り寄せる。","全て手繰り寄せたら1セット。"],errors:"足首・膝を動かすのはNG。足指の曲げ伸ばしのみ。",purpose:"足底内在筋・エッジング強化"},
  band_toe_flexion:{id:"band_toe_flexion",name:"バンド・トゥフレクション",category:"foot",categoryLabel:"足指",setup:"座位。バンドを足指5本の先に掛ける。",motion:["足首90度固定のまま足指だけを強く下へ曲げる。","1秒静止しゆっくり戻す。"],errors:"足首の底屈はNG。足指だけを動かす。",purpose:"足指屈曲力・掻き込み強化"},
};

// ============================================================
// PHASE DEFINITIONS (0-5)
// ============================================================
export const PHASES = [
  {
    id:0,name:"再適応・関節耐性",duration:"4〜6週",goal:"可動域改善、腱再適応、神経パターン再獲得",
    sessions:[
      {id:"p0_pull",name:"Pull / Grip + モビリティ",exercises:[
        {id:"deadhang",sets:3,defaultReps:"30秒",tempo:"—",rest:60},
        {id:"eccentric_pullup",sets:3,defaultReps:"3回",tempo:"5秒下降",rest:90},
        {id:"towel_hang",sets:2,defaultReps:"15秒",tempo:"—",rest:60},
        {id:"thoracic_rotation",sets:2,defaultReps:"8回/側",tempo:"2秒保持",rest:0},
        {id:"figure4_stretch",sets:2,defaultReps:"30秒/側",tempo:"—",rest:0},
      ]},
      {id:"p0_legs",name:"Legs / Balance + モビリティ",exercises:[
        {id:"goblet_squat",sets:3,defaultReps:"8回",tempo:"3-1-2-0",rest:60},
        {id:"sl_rdl",sets:2,defaultReps:"6回/側",tempo:"3-1-1-0",rest:60},
        {id:"single_leg_balance",sets:3,defaultReps:"最大保持/側",tempo:"—",rest:30},
        {id:"calf_eccentric",sets:2,defaultReps:"12回",tempo:"3秒下降",rest:0},
        {id:"hip_9090",sets:2,defaultReps:"6回/側",tempo:"—",rest:0},
      ]},
      {id:"p0_mixed",name:"体幹 / 上肢補助 + モビリティ",exercises:[
        {id:"supported_1hand",sets:2,defaultReps:"15秒/側",tempo:"—",rest:60},
        {id:"hanging_knee_raise",sets:3,defaultReps:"8回",tempo:"2-1-2-0",rest:60},
        {id:"band_pullapart",sets:2,defaultReps:"15回",tempo:"2-0-2-0",rest:45},
        {id:"wall_slide",sets:2,defaultReps:"8回",tempo:"3秒/回",rest:0},
        {id:"deep_squat_hold",sets:2,defaultReps:"30秒",tempo:"—",rest:0},
      ]},
    ],
    test:[
      {label:"懸垂",target:"8回（正しいフォーム）"},
      {label:"デッドハング",target:"90秒維持"},
      {label:"ロックオフ（トップ）",target:"15秒"},
      {label:"4の字ストレッチ（右）",target:"痛みなく30秒"},
      {label:"ゴブレットSQ",target:"10kg×12回 3-1-2-0"},
      {label:"ニーレイズ",target:"10回（振り子なし）"},
      {label:"右膝痛",target:"軽減傾向"},
    ],
  },
  {
    id:1,name:"基礎構築",duration:"8〜12週",goal:"基本筋力、腱強化、モビリティ継続改善",
    sessions:[
      {id:"p1_pull",name:"Pull / Grip 強化",exercises:[
        {id:"pullup",sets:4,defaultReps:"6回",tempo:"2-0-1-1",rest:90},
        {id:"towel_hang",sets:3,defaultReps:"25秒",tempo:"—",rest:60},
        {id:"scapular_pullup",sets:3,defaultReps:"8回",tempo:"2-1-2-0",rest:60},
        {id:"reverse_wrist_curl",sets:2,defaultReps:"15回",tempo:"2-1-2-0",rest:45},
        {id:"pnf_hamstring",sets:2,defaultReps:"4サイクル/側",tempo:"—",rest:0},
      ]},
      {id:"p1_legs",name:"下半身 / 運搬基盤",exercises:[
        {id:"bulgarian_split",sets:3,defaultReps:"8回/側",tempo:"3-1-2-0",rest:90},
        {id:"sl_rdl",sets:3,defaultReps:"8回/側",tempo:"3-1-1-0",rest:60},
        {id:"suitcase_march",sets:3,defaultReps:"20歩",tempo:"—",rest:60},
        {id:"cossack_squat",sets:2,defaultReps:"6回/側",tempo:"3-1-1-0",rest:0},
        {id:"hip_9090",sets:2,defaultReps:"8回/側",tempo:"—",rest:0},
      ]},
      {id:"p1_core",name:"体幹 / 障害予防",exercises:[
        {id:"hanging_leg_raise",sets:3,defaultReps:"8回",tempo:"2-1-2-0",rest:60},
        {id:"deadbug_band",sets:3,defaultReps:"8回/側",tempo:"3-1-1-0",rest:45},
        {id:"band_facepull",sets:3,defaultReps:"12回",tempo:"2-1-2-0",rest:45},
        {id:"towel_gather",sets:2,defaultReps:"3往復/足",tempo:"—",rest:0},
        {id:"thoracic_rotation",sets:2,defaultReps:"10回/側",tempo:"2秒保持",rest:0},
      ]},
    ],
    test:[
      {label:"懸垂",target:"12回（正しいフォーム）"},
      {label:"タオルハング",target:"30秒"},
      {label:"ブルガリアンSQ",target:"10kg×10回/側"},
      {label:"レッグレイズ",target:"12回（振り子なし）"},
      {label:"90/90ポジション",target:"背筋立てて座れる"},
      {label:"前屈",target:"指先が床につく"},
    ],
  },
  {
    id:2,name:"専門強化",duration:"8〜12週",goal:"指保持力、ロックオフ、片脚パワー",
    sessions:[
      {id:"p2_climb",name:"クライミング・フィジカル",exercises:[
        {id:"towel_french",sets:3,defaultReps:"3回",tempo:"各3秒静止",rest:120},
        {id:"towel_hang",sets:3,defaultReps:"30秒",tempo:"—",rest:90},
        {id:"pullup",sets:4,defaultReps:"8回",tempo:"2-0-1-1",rest:90},
        {id:"wide_pinch",sets:3,defaultReps:"20秒",tempo:"—",rest:60},
        {id:"band_toe_flexion",sets:2,defaultReps:"15回/足",tempo:"1秒静止",rest:0},
      ]},
      {id:"p2_power",name:"片脚パワー / 運搬",exercises:[
        {id:"bulgarian_split",sets:4,defaultReps:"8回/側",tempo:"3-0-1-0",rest:90},
        {id:"pistol_squat",sets:3,defaultReps:"5回/側",tempo:"3-1-1-0",rest:90},
        {id:"suitcase_march",sets:3,defaultReps:"30歩",tempo:"—",rest:60},
        {id:"cossack_squat",sets:2,defaultReps:"8回/側",tempo:"—",rest:0},
        {id:"figure4_stretch",sets:2,defaultReps:"30秒/側",tempo:"—",rest:0},
      ]},
      {id:"p2_core",name:"体幹 / 前腕 / ケア",exercises:[
        {id:"hanging_leg_raise",sets:3,defaultReps:"12回",tempo:"2-1-2-0",rest:60},
        {id:"lsit",sets:3,defaultReps:"15秒",tempo:"—",rest:60},
        {id:"reverse_wrist_curl",sets:3,defaultReps:"15回",tempo:"2-1-2-0",rest:45},
        {id:"band_facepull",sets:3,defaultReps:"15回",tempo:"2-1-2-0",rest:0},
        {id:"pnf_hamstring",sets:2,defaultReps:"4サイクル/側",tempo:"—",rest:0},
      ]},
    ],
    test:[
      {label:"懸垂",target:"15回"},
      {label:"タオル・フレンチ",target:"各ポジション5秒×3回"},
      {label:"ロックオフ（トップ）",target:"20秒"},
      {label:"ピストルSQ（補助）",target:"8回/側"},
      {label:"Lシット",target:"15秒"},
      {label:"ピンチホールド",target:"10kg×25秒"},
    ],
  },
  {
    id:3,name:"統合",duration:"6〜8週",goal:"タクティカル＋クライミング複合、実践的出力",
    sessions:[
      {id:"p3_complex",name:"複合プル / グリップ",exercises:[
        {id:"weighted_pullup",sets:4,defaultReps:"5回",tempo:"2-0-1-1",rest:120},
        {id:"towel_french",sets:3,defaultReps:"4回",tempo:"各5秒静止",rest:120},
        {id:"wide_pinch",sets:3,defaultReps:"25秒",tempo:"—",rest:60},
        {id:"reverse_wrist_curl",sets:2,defaultReps:"20回",tempo:"2-0-2-0",rest:0},
        {id:"thoracic_rotation",sets:2,defaultReps:"10回/側",tempo:"—",rest:0},
      ]},
      {id:"p3_tactical",name:"タクティカル複合",exercises:[
        {id:"bulgarian_split",sets:4,defaultReps:"10回/側",tempo:"2-0-1-0",rest:90},
        {id:"suitcase_march",sets:3,defaultReps:"40歩",tempo:"—",rest:60},
        {id:"pistol_squat",sets:3,defaultReps:"6回/側",tempo:"2-1-1-0",rest:90},
        {id:"deadbug_band",sets:3,defaultReps:"10回/側",tempo:"2-1-1-0",rest:0},
        {id:"cossack_squat",sets:2,defaultReps:"8回/側",tempo:"—",rest:0},
      ]},
      {id:"p3_endurance",name:"持久力 / 体幹 / ケア",exercises:[
        {id:"deadhang",sets:3,defaultReps:"最大保持",tempo:"—",rest:90},
        {id:"hanging_leg_raise",sets:3,defaultReps:"15回",tempo:"1-1-1-0",rest:45},
        {id:"lsit",sets:3,defaultReps:"20秒",tempo:"—",rest:60},
        {id:"band_facepull",sets:3,defaultReps:"15回",tempo:"2-1-2-0",rest:0},
        {id:"pnf_hamstring",sets:2,defaultReps:"4サイクル/側",tempo:"—",rest:0},
      ]},
    ],
    test:[
      {label:"加重懸垂",target:"体重+10kg×5回"},
      {label:"タオル・フレンチ",target:"各5秒×4回"},
      {label:"デッドハング",target:"120秒"},
      {label:"ピストルSQ",target:"自重×8回/側（補助なし）"},
      {label:"スーツケースマーチ",target:"10kg×50歩（揺れなし）"},
      {label:"Lシット",target:"20秒"},
    ],
  },
  {
    id:4,name:"高強度特化",duration:"6〜8週",goal:"5.13フィジカル直結＋タクティカル高強度",
    sessions:[
      {id:"p4_maxpull",name:"最大プル / 接触筋力",exercises:[
        {id:"weighted_pullup",sets:5,defaultReps:"3回",tempo:"2-0-1-1",rest:180},
        {id:"towel_french",sets:4,defaultReps:"3回",tempo:"各7秒静止",rest:150},
        {id:"towel_hang",sets:3,defaultReps:"最大保持",tempo:"—",rest:90},
        {id:"wide_pinch",sets:3,defaultReps:"最大保持",tempo:"—",rest:60},
        {id:"band_toe_flexion",sets:2,defaultReps:"20回/足",tempo:"1秒静止",rest:0},
      ]},
      {id:"p4_tactical_max",name:"タクティカル最大筋力",exercises:[
        {id:"pistol_squat",sets:4,defaultReps:"5回/側",tempo:"2-1-1-0",rest:120},
        {id:"bulgarian_split",sets:4,defaultReps:"6回/側",tempo:"3-1-1-0",rest:90},
        {id:"sl_rdl",sets:3,defaultReps:"8回/側",tempo:"3-1-1-0",rest:60},
        {id:"suitcase_march",sets:3,defaultReps:"50歩",tempo:"—",rest:60},
        {id:"hip_9090",sets:2,defaultReps:"10回/側",tempo:"—",rest:0},
      ]},
      {id:"p4_core_end",name:"体幹最大出力 / ケア",exercises:[
        {id:"hanging_leg_raise",sets:4,defaultReps:"12回",tempo:"1-1-1-0",rest:60},
        {id:"lsit",sets:3,defaultReps:"25秒",tempo:"—",rest:60},
        {id:"deadbug_band",sets:3,defaultReps:"12回/側",tempo:"2-1-1-0",rest:45},
        {id:"band_facepull",sets:3,defaultReps:"15回",tempo:"2-1-2-0",rest:0},
        {id:"pnf_hamstring",sets:2,defaultReps:"4サイクル/側",tempo:"—",rest:0},
      ]},
    ],
    test:[
      {label:"加重懸垂",target:"体重+15kg×3回"},
      {label:"タオルハング",target:"45秒"},
      {label:"ロックオフ（トップ）",target:"30秒"},
      {label:"ロックオフ（90度）",target:"30秒"},
      {label:"ピストルSQ",target:"自重×10回/側"},
      {label:"Lシット",target:"25秒"},
    ],
  },
  {
    id:5,name:"ピーキング ─ 5.13 / 特殊部隊水準",duration:"4〜6週",goal:"最終目標到達・維持",
    sessions:[
      {id:"p5_peak_climb",name:"クライミング・ピーク",exercises:[
        {id:"weighted_pullup",sets:5,defaultReps:"2回",tempo:"2-0-1-2",rest:180},
        {id:"towel_french",sets:4,defaultReps:"3回",tempo:"各10秒静止",rest:180},
        {id:"towel_hang",sets:4,defaultReps:"最大保持",tempo:"—",rest:120},
        {id:"wide_pinch",sets:3,defaultReps:"最大保持",tempo:"—",rest:60},
        {id:"band_toe_flexion",sets:2,defaultReps:"20回/足",tempo:"—",rest:0},
      ]},
      {id:"p5_peak_tactical",name:"タクティカル・ピーク",exercises:[
        {id:"pistol_squat",sets:5,defaultReps:"5回/側",tempo:"2-0-1-0",rest:120},
        {id:"suitcase_march",sets:4,defaultReps:"60歩",tempo:"—",rest:60},
        {id:"sl_rdl",sets:3,defaultReps:"10回/側",tempo:"3-1-1-0",rest:60},
        {id:"cossack_squat",sets:3,defaultReps:"10回/側",tempo:"—",rest:0},
        {id:"figure4_stretch",sets:2,defaultReps:"30秒/側",tempo:"—",rest:0},
      ]},
      {id:"p5_peak_core",name:"体幹・総仕上げ",exercises:[
        {id:"hanging_leg_raise",sets:4,defaultReps:"15回",tempo:"1-1-1-0",rest:60},
        {id:"lsit",sets:4,defaultReps:"30秒",tempo:"—",rest:60},
        {id:"deadbug_band",sets:3,defaultReps:"12回/側",tempo:"2-1-1-0",rest:45},
        {id:"reverse_wrist_curl",sets:2,defaultReps:"20回",tempo:"2-0-2-0",rest:0},
        {id:"thoracic_rotation",sets:2,defaultReps:"10回/側",tempo:"—",rest:0},
      ]},
    ],
    test:[
      {label:"加重懸垂",target:"体重+20kg×3回（5.13要求水準: Hörst理論）"},
      {label:"タオル・フレンチ",target:"各10秒×3回"},
      {label:"デッドハング",target:"150秒"},
      {label:"タオルハング",target:"60秒"},
      {label:"ピストルSQ",target:"自重×12回/側"},
      {label:"スーツケースマーチ",target:"10kg×60歩＋揺れゼロ"},
      {label:"Lシット",target:"30秒"},
    ],
  },
];

export const CAT_COLORS = {
  climbing:"#e94560",tactical:"#f5a623",core:"#a78bfa",mobility:"#4ecdc4",forearm:"#fb923c",foot:"#34d399",
};
