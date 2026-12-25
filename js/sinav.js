/* SİRÂC — konu sonu mini sınav. Her soru, konunun kütüphanedeki özetine dayanır.
   Biçim: konu|soru|doğru|yanlış|yanlış|yanlış */
const SINAV = `
adem|Meleklere secde emredilince kim kibirlenip secde etmedi?|İblis|Hârût|Karun|Câlût
adem|Hz. Âdem ile eşi hatalarından sonra ne yaptı?|Tövbe etti|Hatayı inkâr etti|Birbirini suçladı|Yeryüzünden kaçtı
nuh|Kur'an'a göre Hz. Nuh kavmi arasında ne kadar kaldı?|Bin yıldan elli yıl eksik|Üç yüz dokuz yıl|Kırk yıl|Yüz yirmi yıl
nuh|Hz. Nuh'un ailesinden kim inanmayanlar arasında kaldı?|Oğlu|Babası|Kardeşi|Amcası
ibrahim|Hz. İbrahim gerçek Rabbi anlatırken neyin batışından söz etti?|Yıldız, ay ve güneşin|Geminin|Şehrin|Fırtınanın
ibrahim|Hz. İbrahim Kâbe'nin temellerini kiminle yükseltti?|İsmail|İshak|Yakup|Lut
ismail|Hz. İsmail babasının rüyasını duyunca ne dedi?|Emrolunduğun şeyi yap|Beni bırak gideyim|Bir işaret göster|Rüyalara güvenilmez
ismail|Kur'an Hz. İsmail'i hangi özelliğiyle anar?|Sözüne sadık|Demiri yumuşatan|Kuş dilini bilen|Rüya yorumlayan
ishak|Hz. İshak'ın annesi kimdir?|Sâre|Hâcer|Meryem|Sümeyye
ishak|Hz. İshak'ın ardından kim müjdelenmiştir?|Hz. Yakup|Hz. Musa|Hz. Davud|Hz. Yahya
yakup|Hz. Yakup, Yusuf'u kaybedince ne dedi?|Artık bana düşen güzel bir sabırdır|Bana çarşının yolunu gösterin|Asla, Rabbim benimledir|Ben ondan hayırlıyım
yakup|Hz. Yakup oğullarına ne vasiyet etti?|Yalnız Allah'a kulluk etmelerini|Mısır'dan ayrılmalarını|Bir kale yapmalarını|Ticaret yapmalarını
yusuf|Hz. Yusuf hangi bilgisiyle hükümdarın güvenini kazandı?|Rüya tabiri|Gemi yapımı|Demircilik|Hekimlik
yusuf|Hz. Yusuf sonunda kardeşlerine ne yaptı?|Onları affetti|Onları zindana attı|Onları sürgün etti|Onları tanımadı
musa|Hz. Musa nerede büyüdü?|Firavun'un sarayında|Hira mağarasında|Medine'de|Sebe ülkesinde
musa|Hz. Musa Allah ile nerede konuştu?|Tur'da|Cûdî'de|Uhud'da|Sevr'de
harun|Hz. Musa, Harun'u neden yardımcı istedi?|Dili daha fasih olduğu için|Daha zengin olduğu için|Daha güçlü olduğu için|Firavun'u tanıdığı için
harun|Musa Tur'dayken kavmi neye taptı?|Buzağıya|Güneşe|Ateşe|Yıldıza
davud|Hz. Davud kimi öldürdü?|Câlût'u|Firavun'u|Karun'u|Nemrut'u
davud|Hz. Davud'a hangi kitap indirildi?|Zebur|Tevrat|İncil|Kur'an
suleyman|Hz. Süleyman kimin sözünü duyunca gülümsedi?|Karıncanın|Hüdhüdün|Balığın|Devenin
suleyman|Hz. Süleyman neye dayalıyken vefat etti?|Asasına|Tahtına|Kapıya|Kılıcına
eyyub|Hz. Eyyub neyle imtihan edildi?|Malını, ailesini ve sağlığını kaybetmekle|Zindana atılmakla|Denizde boğulmakla|Kavminin sürgünüyle
eyyub|Hz. Eyyub duasında Allah'ı nasıl andı?|Merhametlilerin en merhametlisi|Hesap görenlerin en hızlısı|Yaratanların en güzeli|Hükmedenlerin en üstünü
yunus|Hz. Yunus'u ne yuttu?|Büyük bir balık|Bir kuyu|Bir mağara|Bir fırtına
yunus|Hz. Yunus'un kavmi sonunda ne yaptı?|İman etti|Helak oldu|Şehri terk etti|Ona savaş açtı
zekeriyya|Melekler Hz. Zekeriyya'ya kimi müjdeledi?|Yahya'yı|İsa'yı|Yusuf'u|İshak'ı
zekeriyya|Hz. Zekeriyya kimin himayesini üstlenmişti?|Hz. Meryem'in|Hz. Hatice'nin|Hz. Hâcer'in|Hz. Âsiye'nin
yahya|Hz. Yahya'ya hikmet ne zaman verildi?|Daha çocukken|Kırk yaşında|Yaşlılığında|Hicretten sonra
yahya|Hz. Yahya'nın babası kimdir?|Hz. Zekeriyya|Hz. İmran|Hz. Yakup|Hz. Davud
isa|Hz. İsa beşikteyken ne yaptı?|Konuşarak annesini savundu|Hastaları iyileştirdi|Putları kırdı|Rüya yorumladı
isa|Hz. İsa'ya hangi kitap verildi?|İncil|Zebur|Tevrat|Suhuf
muhammed|İlk vahiy geldiğinde Hz. Muhammed kaç yaşındaydı?|Kırk|Yirmi beş|Otuz|Elli
muhammed|Medine'ye hicret hangi yıl oldu?|622|610|630|632
ashab-i-kehf|Gençler inançları için nereye sığındı?|Bir mağaraya|Bir gemiye|Bir kaleye|Bir çöle
ashab-i-kehf|Uyandıklarında aralarından birini neden şehre gönderdiler?|Yiyecek alması için|Hükümdarla görüşmesi için|Silah bulması için|Ailelerini getirmesi için
ashab-i-uhdud|Zalimler inananları neyin içine attı?|Ateş dolu hendeklere|Derin bir kuyuya|Denize|Zindana
ashab-i-uhdud|İnananlardan neden intikam aldılar?|Allah'a iman ettikleri için|Şehri terk ettikleri için|Vergi vermedikleri için|Kaleyi yıktıkları için
karun|Karun servetini neye bağladı?|Kendi bilgisine|Babasının mirasına|Hz. Musa'nın duasına|Firavun'un yardımına
karun|Karun'un sonu ne oldu?|Sarayıyla yere geçirildi|Denizde boğuldu|Rüzgârla savruldu|Sürgüne gönderildi
firavun|Firavun ne zaman iman ettiğini söyledi?|Boğulurken|Asa mucizesini görünce|Hz. Musa doğduğunda|Tur Dağı'nda
firavun|Kur'an'a göre Firavun'un bedeni neden kurtarılacaktı?|Sonrakilere ibret olsun diye|Ailesi istediği için|Hz. Musa dilediği için|Krallığı sürsün diye
deniz|Hz. Musa denizi nasıl yardı?|Asasını denize vurarak|Mektup göndererek|Set yaparak|Gemi inşa ederek
deniz|“Yakalandık” diyenlere Hz. Musa ne cevap verdi?|Asla! Rabbim benimledir|Geri dönün|Teslim olun|Dağlara sığının
yusuf-kuyu|Kardeşleri babalarına neyle geldi?|Kanlı bir gömlekle|Bir mektupla|Boş bir su kabıyla|Bir asayla
yusuf-kuyu|Hz. Yusuf'u kuyudan kim çıkardı?|Bir kervan|Babası|Kardeşleri|Mısır askerleri
sebe|Sebe Melikesi'nin haberini kim getirdi?|Hüdhüd kuşu|Bir karınca|Bir kervan|Bir balıkçı
sebe|Sebe Melikesi önceleri neye tapıyordu?|Güneşe|Aya|Buzağıya|Ateşe
yunus-dua|Hz. Yunus karanlıklar içinde ne yaptı?|Hatasını itiraf edip Allah'ı tesbih etti|Kavmine beddua etti|Yardım için bağırdı|Gemiyi bekledi
yunus-dua|Allah, Hz. Yunus'u kurtarınca ne buyurdu?|Biz mü'minleri işte böyle kurtarırız|Sabret, vakti gelecek|Kitabını oku|Şehre geri dönme
iki-bahce|Bahçe sahibinin hatası neydi?|Servetiyle böbürlenmek|Bahçeyi sulamamak|Arkadaşını kandırmak|Ürünü satmamak
iki-bahce|Kıssanın sonunda ne oldu?|Ürünler helak oldu, adam pişman oldu|Adam bir bahçe daha aldı|Arkadaşı bahçeyi satın aldı|Bahçe ikiye bölündü
zulkarneyn|Zülkarneyn seddi neden yaptı?|Ye'cüc ve Me'cüc'e karşı|Sele karşı|Firavun'a karşı|Fil ordusuna karşı
zulkarneyn|Set hangi malzemelerle yapıldı?|Demir ve erimiş bakır|Taş ve kireç|Ağaç ve toprak|Altın ve gümüş
yecuc|Kur'an Ye'cüc ve Me'cüc'ü nasıl anlatır?|Bozgunculuk yapan topluluklar|Ticaret yapan kervanlar|Mağarada uyuyan gençler|Kâbe'yi koruyanlar
yecuc|Set, vakti geldiğinde ne olacak?|Yerle bir olacak|Yükselecek|Altına dönüşecek|Denize taşınacak
fil|Fil sahipleri ne yapmak istiyordu?|Kâbe'yi yıkmak|Medine'yi kuşatmak|Mısır'ı almak|Seddi aşmak
fil|Fil sahiplerinin üzerine ne gönderildi?|Sürü sürü kuşlar|Çekirgeler|Tufan|Kum fırtınası
meryem|Hz. Meryem nerede büyüdü?|Mabette|Sarayda|Mısır'da|Mağarada
meryem|Hz. Meryem'i Allah'a kim adamıştı?|Annesi|Zekeriyya|Babası|Kavmi
ibrahim-ates|Allah ateşe ne buyurdu?|İbrahim'e karşı serin ve esenlik ol|Sönüp kül ol|Göğe yüksel|Kavmi kuşat
ibrahim-ates|Kavmi Hz. İbrahim'i neden yakmak istedi?|Putları kırdığı için|Şehri terk ettiği için|Hükümdarı eleştirdiği için|Kâbe'yi yaptığı için
nuh-gemi|Gemi sonunda nereye oturdu?|Cûdî'ye|Tur'a|Uhud'a|Hira'ya
nuh-gemi|Gemi yapılırken kavmin ileri gelenleri ne yaptı?|Alay etti|Yardım etti|Gemiyi yaktı|Şehri boşalttı
lut|Kavmi Hz. Lut'u neyle tehdit etti?|Şehirden çıkarmakla|Ateşe atmakla|Kuyuya atmakla|Köle yapmakla
lut|Ailesinden kim kurtulanlar arasında değildi?|Eşi|Kızı|Kardeşi|Babası
ebubekir|Hz. Ebubekir hicrette kimin yol arkadaşıydı?|Hz. Peygamber'in|Hz. Ali'nin|Hz. Bilal'in|Hz. Hamza'nın
ebubekir|Hz. Ebubekir döneminde hangi iş başlatıldı?|Kur'an'ın bir mushafta toplanması|Hicri takvim|Divan teşkilatı|Hendek kazılması
omer|Hicri takvimi hangi halife başlattı?|Hz. Ömer|Hz. Ebubekir|Hz. Osman|Hz. Ali
omer|Hz. Ömer hangi yıllarda halifelik yaptı?|634-644|632-634|644-656|656-661
osman|Hz. Osman neden Zinnûreyn olarak anılır?|Hz. Peygamber'in iki kızıyla evlendiği için|İki kez hicret ettiği için|İki savaşta sancaktar olduğu için|İki dil bildiği için
osman|Hz. Osman hangi kuyuyu satın alıp vakfetti?|Rûme|Zemzem|Bedir|Hudeybiye
ali|Hz. Ali hicret gecesi ne yaptı?|Peygamber'in yatağında yattı|Sevr mağarasını kapattı|Kervanı durdurdu|Medine'ye haber götürdü
ali|Hz. Ali nerede şehit edildi?|Kûfe'de|Medine'de|Şam'da|Uhud'da
hamza|Hz. Hamza hangi savaşta şehit oldu?|Uhud|Bedir|Hendek|Mute
hamza|Hz. Hamza nasıl anıldı?|Şehitlerin efendisi|Allah'ın kılıcı|Bu ümmetin emini|İkinin ikincisi
bilal|Hz. Bilal işkence görürken ne diyordu?|Ehad, Ehad|Oku, Oku|Sabır, Sabır|Selam, Selam
bilal|Hz. Bilal'i kim satın alıp azat etti?|Hz. Ebubekir|Hz. Osman|Hz. Ömer|Abdurrahman bin Avf
musab|Mus'ab bin Umeyr Medine'ye niçin gönderildi?|Kur'an öğretmek için|Ticaret yapmak için|Hendek kazmak için|Elçi değişimi için
musab|Mus'ab Uhud'da hangi görevdeydi?|Sancaktar|Okçu komutanı|Kâtip|Rehber
halid|Halid bin Velid ne zaman Müslüman oldu?|Hudeybiye'den sonra|İlk vahiyde|Bedir'den önce|Hicret gecesi
halid|Halid hangi savaşta orduyu kurtardı?|Mute|Uhud|Hendek|Bedir
selman|Hendek kazılmasını kim önerdi?|Selman-ı Farisi|Halid bin Velid|Hz. Hamza|Ammar bin Yasir
selman|Selman-ı Farisi aslen nereliydi?|İranlı|Habeşistanlı|Mısırlı|Yemenli
ebu-ubeyde|Hz. Peygamber Ebu Ubeyde'yi nasıl nitelendirdi?|Bu ümmetin emini|Allah'ın kılıcı|Şehitlerin efendisi|Peygamber'in müezzini
ebu-ubeyde|Ebu Ubeyde neden vefat etti?|Amvâs vebasından|Uhud'da aldığı yaradan|Suikasttan|Yolda susuzluktan
abdurrahman|Abdurrahman bin Avf Medine'de ne istedi?|Çarşının yolunu|Bir ev|Bir bahçe|Bir deve
abdurrahman|Yeniden nasıl zenginleşti?|Ticaretle|Çiftçilikle|Mirasla|Madencilikle
ammar|İslam'ın ilk şehidi olarak kim bilinir?|Sümeyye|Hatice|Hamza|Yasir
ammar|Hz. Peygamber Yasir ailesine ne dedi?|Sabredin, yeriniz cennettir|Mekke'den çıkın|Susun ve bekleyin|Savaşa hazırlanın
suffe|Suffe neredeydi?|Mescid-i Nebevî'nin bir köşesinde|Kâbe'nin yanında|Uhud eteğinde|Hira mağarasında
suffe|Suffe ehlinin en tanınmışlarından biri kimdir?|Ebu Hureyre|Ebu Ubeyde|Hz. Osman|Halid bin Velid
ilk-vahiy|İlk vahyin ilk emri neydi?|Oku|Kalk|Sabret|Secde et
ilk-vahiy|İlk iman eden kim oldu?|Hz. Hatice|Hz. Ömer|Hz. Bilal|Hz. Hamza
islamin-dogusu|İslam'dan önce Arap yarımadasında ne yaygındı?|Putperestlik ve kabile taassubu|Tek merkezli devlet|Yazılı anayasa|Medreseler
islamin-dogusu|İslam toplumu hangi değerlerle dönüştürdü?|Tevhid, adalet ve merhamet|Soy üstünlüğü|Servet yarışı|Kabile intikamı
mekke|Mekke'de Müslümanlara uygulanan boykot ne kadar sürdü?|Üç yıl|Bir ay|On yıl|Altı ay
mekke|Mekke döneminde bir kısım Müslüman nereye hicret etti?|Habeşistan'a|Mısır'a|İran'a|Yemen'e
hicret|Hicrette hangi mağarada kalındı?|Sevr|Hira|Kehf|Cûdî
hicret|Medine'de kimler kardeş ilan edildi?|Muhacirler ile Ensar|Mekkeliler ile Habeşliler|Okçular ile süvariler|Tüccarlar ile çiftçiler
medine|Medine Sözleşmesi neyi belirledi?|Farklı toplulukların hak ve sorumluluklarını|Ticaret yollarını|Hac günlerini|Halifelik sırasını
medine|Medine döneminde hangi yapı inşa edildi?|Mescid-i Nebevî|Kubbetü's-Sahra|Beytü'l-Hikme|Kâbe
bedir|Kur'an Bedir gününü nasıl anar?|Furkan günü|Apaçık fetih|Hesap günü|Mahşer günü
bedir|Bedir Savaşı hangi yıl oldu?|624|622|627|630
uhud|Uhud'da durum neden tersine döndü?|Okçular yerlerini terk ettiği için|Hendek çöktüğü için|Rüzgâr çıktığı için|Su bittiği için
uhud|Uhud'da şehit olanlardan biri kimdir?|Mus'ab bin Umeyr|Halid bin Velid|Selman-ı Farisi|Hz. Ali
hendek|Hendek kuşatması sonunda düşmanı ne geri çekti?|Şiddetli rüzgâr ve soğuk|Yangın|Barış mektubu|Salgın
hendek|Hendek Savaşı hangi yıl oldu?|627|624|625|628
hudeybiye|Müslümanlar Hudeybiye'ye niçin yola çıkmıştı?|Umre için|Savaş için|Ticaret için|Hicret için
hudeybiye|Kur'an Hudeybiye'yi nasıl niteler?|Apaçık bir fetih|Zor bir gün|Furkan günü|Büyük bir yenilgi
mekke-fethi|Mekke'nin fethinden sonra Hz. Peygamber ne yaptı?|Genel af ilan etti|Şehri boşalttı|Esir pazarı kurdu|Vergiyi artırdı
mekke-fethi|Mekke hangi yıl fethedildi?|630|622|628|632
dort-halife|Dört halifenin sırası hangisidir?|Ebubekir, Ömer, Osman, Ali|Ömer, Ebubekir, Ali, Osman|Ebubekir, Osman, Ömer, Ali|Ali, Ebubekir, Ömer, Osman
dort-halife|Bu dönemde Kur'an ile ilgili ne yapıldı?|Mushaf haline getirilip çoğaltıldı|İlk kez vahyedildi|Türkçeye çevrildi|Matbaada basıldı
emeviler|Emevîlerin başkenti neresiydi?|Şam|Bağdat|Kahire|Medine
emeviler|Emevîlerin bir kolu nerede devam etti?|Endülüs'te|Hindistan'da|Anadolu'da|Yemen'de
abbasiler|Abbasîlerin başkenti neresiydi?|Bağdat|Şam|Kurtuba|Buhara
abbasiler|1258'de Bağdat'ı kim yıktı?|Moğollar|Haçlılar|Emevîler|Osmanlılar
medeniyet|Bîmâristan ne demektir?|Hastane|Kütüphane|Gözlemevi|Pazar yeri
medeniyet|Hangisi İslam dünyasının ilim merkezlerindendi?|Kurtuba|Roma|Paris|Londra
osmanli|İstanbul hangi yıl fethedildi?|1453|1517|1258|1924
osmanli|Hilafet hangi padişahın seferinden sonra Osmanlı'ya geçti?|Yavuz Sultan Selim|Fatih Sultan Mehmet|Kanuni Sultan Süleyman|Osman Gazi
bilim-insanlari|Cebirin temellerini kim attı?|Hârizmî|İbn Sînâ|Bîrûnî|Mimar Sinan
bilim-insanlari|İbnü'l-Heysem hangi alanda deneysel yöntemi kullandı?|Optik|Tıp|Cebir|Mimari
olum|Kur'an'a göre ölüm nedir?|Ahiret hayatına geçiş|Yok oluş|Uyku hâli|Bir ceza
olum|Ecel hakkında Kur'an ne bildirir?|Ne öne alınır ne ertelenir|Zenginler için uzar|Tahmin edilebilir|Herkes için aynıdır
olum-ani|Sekerât neyi ifade eder?|Ölüm sarhoşluğunu|Mahşer meydanını|Amel defterini|Kabir ziyaretini
olum-ani|Melekler mü'minlere ne der?|Korkmayın, üzülmeyin|Kitabını oku|Geri dönün|Acele edin
kabir|Kabir hayatının ayrıntısı hangi bilgi türündendir?|Gayb|Tarih|Tıp|Coğrafya
kabir|Hz. Peygamber kabir azabı için ne yapardı?|Allah'a sığınırdı|Bundan söz etmezdi|Kurban keserdi|Oruç borcu tutardı
berzah|Berzah kelimesi ne anlama gelir?|Engel, perde|Terazi|Köprü|Bahçe
berzah|Berzah hangi iki şeyin arasıdır?|Ölüm ile kıyamet|Doğum ile ölüm|Cennet ile cehennem|Dünya ile ay
mahser|Mahşerde insanlar niçin toplanır?|Hesap için|Hac için|Ticaret için|Savaş için
mahser|O gün insan yakınlarına karşı nasıl davranır?|Onlardan kaçar|Onlara miras bırakır|Onlarla yola çıkar|Onları tanımaz ve gülüp geçer
hesap|Hangi ağırlıktaki iyilik karşılık bulur?|Zerre ağırlığındaki|Yalnızca büyük olan|Dağ kadar olan|Yalnızca görülen
hesap|Kitabı sağından verilen kişi nasıl döner?|Sevinçle|Pişmanlıkla|Korkuyla|Sessizce
amel-defteri|Amelleri yazan melekler nasıl adlandırılır?|Kirâmen kâtibîn|Hârût ve Mârût|Münker ve Nekir|Hamele-i arş
amel-defteri|Kitap kişiye verilince ne denir?|Oku kitabını|Sakla kitabını|Kitabını değiştir|Kitabını unut
mizan|Mizan nedir?|Amellerin tartıldığı terazi|Bir köprü|Bir bahçe|Bir defter
mizan|Tartıları ağır gelen neye kavuşur?|Hoşnut bir hayata|Derin bir çukura|Dünyaya dönüşe|Uzun bir bekleyişe
sirat|Sırat hadislerde nasıl anlatılır?|Cehennem üzerine kurulan köprü|Gökteki kapı|Cennetteki ırmak|Yeryüzündeki set
sirat|Sırattan geçiş hızı neye göredir?|Amellere göre|Yaşa göre|Soya göre|Servete göre
cennet|Cennetteki en büyük nimet nedir?|Allah'ın rızası|Irmaklar|Köşkler|Gölgelikler
cennet|Cennette hangisi yoktur?|Boş söz ve günah|Selam|Irmaklar|Bahçeler
cehennem|Cehennem anlatımlarının amacı nedir?|Uyarmak ve hayra yöneltmek|Ümitsizliğe düşürmek|Merak uyandırmak|Tarih bilgisi vermek
cehennem|Her şeyi kuşatan nedir?|Allah'ın rahmeti|Azap|Zaman|Dünya malı
kiyamet-alametleri|Kıyamet için tarih tahmini yapmak nasıldır?|Doğru değildir|Farzdır|Sünnettir|Âlimlere serbesttir
kiyamet-alametleri|Kıyamet nasıl kopacaktır?|Ansızın|Yıllar öncesinden ilan edilerek|Yalnızca bir şehirde|Yavaş yavaş, bir asırda
dirilis|“Kemikleri kim diriltecek?” sorusuna cevap nedir?|Onları ilk defa yaratan|Melekler|Hiç kimse|Rüzgâr
dirilis|Dirilişe örnek olarak ne gösterilir?|Ölü toprağın yağmurla canlanması|Ayın batışı|Denizin yarılması|Demirin erimesi
sefaat|Şefaat kimin izniyle olur?|Allah'ın|Meleklerin|Âlimlerin|Ailenin
sefaat|Şefaat inancı neye dayanak yapılmamalıdır?|Amelsizliğe|Duaya|Umuda|İyiliğe
allah|İslam'da imanın temeli nedir?|Allah'ın birliğine inanmak|Soyunu bilmek|Hacca gitmek|Kitap yazmak
allah|Allah nasıl tanınır?|İsim ve sıfatlarıyla|Resimlerle|Rüyalarla|Heykellerle
melekler|Vahiyle görevli melek hangisidir?|Cebrail|Mikail|İsrafil|Azrail
melekler|Sur ile görevli melek hangisidir?|İsrafil|Cebrail|Azrail|Mikail
kitaplar|Son vahiy hangisidir?|Kur'an|İncil|Tevrat|Zebur
kitaplar|Zebur'dan başka hangisi indirilen kitaplardandır?|Tevrat|el-Kânûn|Mushaf-ı Osman|Sahîh-i Buhârî
peygamberlere|Kur'an'da adı geçen kaç peygamber bilinir?|Yirmi beş|On iki|Kırk|Yüz
peygamberlere|Müslümanlar peygamberlere nasıl inanır?|Ayrım yapmadan hepsine|Yalnızca sonuncusuna|Yalnızca kitap verilenlere|Yalnızca dördüne
ahirete|Ahirete iman neyi güçlendirir?|Sorumluluk bilincini|Servet hırsını|Merakı|Tembelliği
ahirete|Ahirete iman hangisini içerir?|Dirilişe ve hesaba inanmayı|Rüyalara inanmayı|Yıldız falını|Ruh çağırmayı
kader|İnsan neden sorumludur?|İradesiyle seçim yaptığı için|Kaderini bildiği için|Güçlü olduğu için|Melek olmadığı için
kader|Âlimler Allah'ın bilmesi hakkında ne der?|İnsanı zorlamaz|İradeyi kaldırır|Yalnızca geçmişi kapsar|Sonradan oluşur
namaz|Farz namaz günde kaç vakittir?|Beş|Üç|Yedi|İki
namaz|Kur'an'a göre namaz insanı nelerden alıkoyar?|Hayâsızlık ve kötülükten|Ticaretten|İlimden|Uykudan
oruc|Ramazan ayının özelliği nedir?|Kur'an'ın indirildiği aydır|Hac ayıdır|Hicretin ayıdır|Mekke'nin fethinin ilan ayıdır
oruc|Orucun amacı nedir?|Takvaya ulaşmak|Kilo vermek|Tasarruf etmek|Dinlenmek
zekat|Zekât için gereken zenginlik ölçüsüne ne denir?|Nisap|Mizan|Divan|Suffe
zekat|Zekât neyi arındırır?|Malı ve gönlü|Yalnızca bedeni|Yalnızca evi|Suyu
hac|Hac kimlere farzdır?|Gücü yetenlere|Yalnızca âlimlere|Yalnızca Mekkelilere|Herkese her yıl
hac|Hac ömürde kaç kez farzdır?|Bir|İki|Yedi|Her yıl
dua|Allah dua edenler için ne bildirir?|Dualarına icabet edeceğini|Beklemeleri gerektiğini|Aracı bulmalarını|Yazılı istemelerini
dua|Dua kulun neyini ifade eder?|Acziyetini ve Allah'a güvenini|Üstünlüğünü|Servetini|Bilgisini
tovbe|Tövbede hangisi bulunmalıdır?|Pişmanlık ve günahı bırakmak|Yalnızca söz|Bir aracı|Yazılı belge
tovbe|Kul hakkı varsa ne yapılır?|Hak ödenir|Unutulur|Yalnızca oruç tutulur|Gizlenir
sabir|Sabredenler musibet anında ne der?|Biz Allah'ınız ve O'na döneceğiz|Bu bizim bilgimizle oldu|Yakalandık|Ben ondan hayırlıyım
sabir|Sabır hangisi değildir?|Pasif bekleyiş|Direnç|Sebat|Dayanma
sukur|Allah şükredenlere ne vaat eder?|Nimetini artırmayı|Uzun ömrü|Şöhreti|Kolay bir işi
sukur|Şükür nelerle yapılır?|Dil, kalp ve nimeti yerinde kullanmakla|Yalnızca malla|Yalnızca sözle|Yalnızca bayramda
tevekkul|Tevekkül ne zaman yapılır?|Gerekli tedbir alındıktan sonra|Hiçbir şey yapmadan|Yalnızca hastayken|İş bittikten sonra
tevekkul|Allah'a tevekkül edene ne yeter?|Allah|Malı|Bilgisi|Ailesi
kul-hakki|Kul hakkı kim helal etmedikçe kalkmaz?|Hak sahibi|Hâkim|İmam|Komşu
kul-hakki|Emanetler kime verilmelidir?|Ehline|En zengine|En yaşlıya|İlk isteyene
helal-haram|Helal ve haram kılma yetkisi kimindir?|Allah'ın|Hükümdarın|Çoğunluğun|Tüccarların
helal-haram|Kur'an hangi şeylerden yemeyi emreder?|Helal ve temiz olanlardan|Pahalı olanlardan|Yalnızca etten|Yalnızca meyveden
guzel-ahlak|Kur'an Hz. Peygamber'in ahlakını nasıl niteler?|Yüce bir ahlak|Sert bir ahlak|Gizli bir ahlak|Eski bir ahlak
guzel-ahlak|Hangisi güzel ahlaktandır?|Öfkeyi yenmek|Böbürlenmek|Kin tutmak|Gösteriş
anne-baba|Yaşlanan anne babaya ne bile denmemelidir?|Öf|Gel|Sus|Bekle
anne-baba|Kur'an anne babaya iyiliği neyin hemen ardından emreder?|Allah'a kulluğun|Zekâtın|Haccın|Savaşın
komsu|Komşu hakkını sürekli tavsiye eden melek kimdir?|Cebrail|Azrail|Mikail|İsrafil
komsu|Hz. Peygamber komşu hakkında ne sanmıştı?|Mirasçı kılınacağını|Akraba sayılacağını|Vekil olacağını|Ortak olacağını
cinler|Cinler neyden yaratılmıştır?|Dumansız ateşten|Topraktan|Nurdan|Sudan
cinler|Cin Suresi neyi anlatır?|Cinlerin Kur'an'ı dinlemesini|Cinlerin şehrini|Hz. Âdem'in yaratılışını|Bir savaşı
seytan|İblis secde etmeyince ne dedi?|Ben ondan hayırlıyım|Ben yaratılmadım|Ben unuttum|Ben korktum
seytan|İblis'in kimler üzerinde gücü yoktur?|Allah'ın ihlaslı kulları|Zenginler|Çocuklar|Hükümdarlar
vesvese|Vesveseden sığınmayı hangi sure öğretir?|Nas|Fil|Asr|Kevser
vesvese|Sürekli ve yıpratıcı vesveselerde ne önemlidir?|Bir uzmana başvurmak|Namazı bırakmak|Kimseye söylememek|Muska almak
nazar|Hz. Peygamber korunmak için hangi sureleri okurdu?|Felak ve Nas|Fil ve Kureyş|Yâsîn ve Mülk|Kehf ve Meryem
nazar|Nazar boncuğuna güvenmek nasıldır?|Tavsiye edilmez|Sünnettir|Farzdır|Kur'an'da emredilir
ruyalar|Kötü rüya için ne tavsiye edilir?|Anlatılmaması|Herkese anlatılması|Yazılması|Satılması
ruyalar|Rüyalar dini hüküm kaynağı mıdır?|Hayır|Evet, her zaman|Yalnızca cuma günleri|Yalnızca âlimlerinki
ruh|Kur'an ruh hakkında ne der?|Rabbimin emrindendir|Ateşten yaratılmıştır|Görülebilir|Zamanla yok olur
ruh|Ruh hakkında insana ne kadar bilgi verilmiştir?|Az bir bilgi|Bütün bilgi|Yalnızca sayısı|Yalnızca şekli
olumden-sonra|Ölümden sonra ilk hangi hayat başlar?|Berzah|Cennet|Mahşer|Dünya
olumden-sonra|Bu konudaki ayrıntılar nasıl anlatılmalıdır?|Yalnız sahih kaynaklarla|Rüyalarla|Filmlerle|Tahminle
kader-degisir|Hadislerde kaderi neyin geri çevirdiği rivayet edilir?|Duanın|Servetin|Yolculuğun|Uykunun
kader-degisir|“Ana kitap O'nun katındadır” hangi surede geçer?|Ra'd|Fil|Yusuf|Rahmân
dua-kabul|Hoşlanmadığımız bir şey için Kur'an ne hatırlatır?|Hakkımızda hayırlı olabileceğini|Mutlaka ceza olduğunu|Hemen değişeceğini|Önemsiz olduğunu
dua-kabul|Hadise göre dua hangi yollardan biriyle karşılık bulur?|Ahirete saklanabilir|Başkasına geçer|Silinir|Yalnızca rüyada verilir
neden-yaratildi|İnsan ve cinler niçin yaratılmıştır?|Allah'a kulluk için|Servet için|Eğlence için|Birbirine hükmetmek için
neden-yaratildi|Ölüm ve hayat neyi sınamak için var edilmiştir?|Kimin daha güzel amel edeceğini|Kimin daha zengin olacağını|Kimin daha uzun yaşayacağını|Kimin daha güçlü olduğunu
melekler-gorur|Yazıcı melekler neyi kaydeder?|Söylenen her sözü|Yalnızca büyük günahları|Yalnızca duaları|Rüyaları
melekler-gorur|Meleklerin algısının ayrıntısı hakkında ne denir?|Ayrıntı verilmez|İnsanla aynıdır|Yalnızca gündüz görürler|Uzaktan göremezler
kiyamet-zamani|Kıyametin vaktini kim bilir?|Yalnızca Allah|Melekler|Peygamberler|Âlimler
kiyamet-zamani|Kıyamet için tarih veren iddialar nasıldır?|Dinen temelsizdir|Kesindir|Hadistir|Farzdır
deccal|Deccal'den hangi kaynakta söz edilir?|Hadislerde|Kur'an'da adıyla|Zebur'da|Medine Sözleşmesi'nde
deccal|Hz. Peygamber namazda Deccal için ne yapardı?|Fitnesinden Allah'a sığınırdı|Adını anardı|Geleceği yılı bildirirdi|Ona karşı ordu hazırlardı
yecuc-kim|Ye'cüc ve Me'cüc'ün kimliği hakkında ne söylenir?|Farklı yorumlar yapılmıştır|Kesin olarak bilinir|Bir peygamberin kavmidir|Meleklerdir
yecuc-kim|Kur'an onları hangi işle anar?|Bozgunculukla|Ticaretle|Gemicilikle|Çobanlıkla
`.trim().split("\n").map(s => { const [k, q, ...a] = s.split("|"); return { k, q, a }; });

/* Beş soru: önce konunun kendi soruları, kalanı aynı kategoriden tekrar */
function sinavSorulari(topic, cat) {
  const kar = (x) => { x = x.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const has = SINAV.filter(s => s.k === topic.id), ids = new Set(cat.topics.map(t => t.id));
  const gecmis = Store.get("history", []).filter(h => String(h.id).startsWith("t:")).map(h => h.id.slice(2));
  const diger = kar(SINAV.filter(s => s.k !== topic.id && ids.has(s.k))).sort((x, y) => gecmis.includes(y.k) - gecmis.includes(x.k));
  return [...kar(has), ...diger].slice(0, 5).map(s => ({ k: s.k, q: s.q, d: s.a[0], a: kar(s.a) }));
}
