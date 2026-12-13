// Ubah semua data di sini. Harga, promo, acara = CONTOH.
const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
const IMG={
 hero:U('1554118811-1e0d58224f24'),interior:U('1501339847302-ac426a4a7cbb'),coffee:U('1495474472287-4d71bcdd2085'),
 beans:U('1509042239860-f550ce710b93'),iced:U('1461023058943-07fcbe16d735'),latte:U('1517701550927-30cf4ba1dba5'),
 capp:U('1572442388796-11668a67e53d'),matcha:U('1515823064-d6e0c04616a7'),pasta:U('1621996346565-e3dbc646d9a9'),
 breakfast:U('1533089860892-a7c6f0a88666'),sandwich:U('1528735602780-2552fd46c7af'),bowl:U('1546069901-ba9599a7e63c'),
 pastry:U('1555507036-ab1f4038808a')
};
const item=(name,category,price,image,description,badge)=>({name,category,price:`Rp ${price}.000`,image,description,badge});
const CONFIG={
 address:'Alamat café',phone:'6281200000000',instagram:'https://instagram.com/',
 hours:'Setiap hari, 08.00–22.00 (contoh)',maps:'House of Moment cafe',
 morning:'Contoh: Senin–Jumat, 08.00–11.00',lunch:'Contoh: Senin–Jumat, 11.00–14.00',
 menu:[
  item('Dirty Latte','Coffee',28,IMG.latte,'Cold milk meets rich espresso.','Signature'),
  item('Mont Blanc','Coffee',32,IMG.iced,'Bold cold brew with silky vanilla cream.','Bestseller'),
  item('Americano','Coffee',22,IMG.coffee,'Clean, bright espresso and water.'),
  item('Cafe Latte','Coffee',28,IMG.beans,'Espresso with soft steamed milk.'),
  item('Cappuccino','Coffee',28,IMG.capp,'Rich espresso under thick foam.'),
  item('Signature Coffee','Coffee',34,IMG.iced,'Our house blend, our own way.','Signature'),
  item('Matcha Latte','Non-Coffee',30,IMG.matcha,'Earthy matcha and fresh milk.'),
  item('Chocolate','Non-Coffee',28,IMG.capp,'Deep, warm cocoa.'),
  item('Fresh Tea','Non-Coffee',20,IMG.matcha,'Freshly brewed, lightly sweet.'),
  item('Signature Refreshment','Non-Coffee',32,IMG.iced,'Fruity and sparkling.'),
  item('Signature Pasta','Food',52,IMG.pasta,'Our favourite pasta plate.','Signature'),
  item('Creamy Pasta','Food',48,IMG.pasta,'Silky cream sauce, parmesan.'),
  item('Breakfast Bowl','Food',42,IMG.bowl,'A fresh start in one bowl.'),
  item('Rice Bowl','Food',45,IMG.bowl,'Warm rice with savoury toppings.'),
  item('Sandwich','Food',38,IMG.sandwich,'Toasted and generously filled.'),
  item('Pastry Selection','Food',25,IMG.pastry,'Baked treats of the day.')
 ],
 events:['Live Performance','Pop Up','Workshop','Community Gathering','Special Dining Event'].map((t,i)=>({title:t,image:[IMG.interior,IMG.coffee,IMG.beans,IMG.hero,IMG.pasta][i],description:'Deskripsi acara akan diisi di sini.',date:'Segera diumumkan',time:'-',location:'House of Moment'})),
 spaces:[['Indoor seating',IMG.hero,'Tempat santai untuk obrolan panjang.'],['Outdoor garden',IMG.interior,'Udara terbuka dan cahaya sore.'],['Dining area',IMG.breakfast,'Meja lega untuk makan bersama.'],['Coffee counter',IMG.coffee,'Lihat barista meracik pesananmu.'],['Community space',IMG.beans,'Ruang untuk berkumpul dan berkarya.']],
 gallery:[['Morning cup',IMG.coffee],['Our room',IMG.interior],['Lunch moment',IMG.pasta],['Coffee preparation',IMG.beans],['Breakfast table',IMG.breakfast],['Iced afternoon',IMG.iced]]
};
