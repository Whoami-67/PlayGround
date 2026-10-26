class Dessert {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }
}

export const products = [
  new Dessert(1, "香草纸杯蛋糕", 12.99, "纸杯蛋糕"),
  new Dessert(2, "法式马卡龙", 3.99, "马卡龙"),
  new Dessert(3, "南瓜纸杯蛋糕", 3.99, "纸杯蛋糕"),
  new Dessert(4, "巧克力纸杯蛋糕", 5.99, "纸杯蛋糕"),
  new Dessert(5, "巧克力椒盐卷饼", 10.99, "椒盐卷饼"),
  new Dessert(6, "草莓冰淇淋", 2.99, "冰淇淋"),
  new Dessert(7, "巧克力马卡龙", 9.99, "马卡龙"),
  new Dessert(8, "草莓椒盐卷饼", 4.99, "椒盐卷饼"),
  new Dessert(9, "黄油碧根果冰淇淋", 2.99, "冰淇淋"),
  new Dessert(10, "石板街冰淇淋", 2.99, "冰淇淋"),
  new Dessert(11, "香草马卡龙", 11.99, "马卡龙"),
  new Dessert(12, "柠檬纸杯蛋糕", 12.99, "纸杯蛋糕"),
];
