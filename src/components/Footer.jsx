export default function Footer({items}) {
    if (items.length === 0) return <footer className="stats"> Daftar belanja masih kosong </footer>;
  
    //rekapan total item
    const totalItems = items.length;
    //rekapan item yang sudah dibeli / checked
    const checkedItems = items.filter((item) => item.checked).length;
    //rekapan persentase item yang sudah dibeli
    const percentage = Math.round((checkedItems / totalItems) * 100);
  
    return <footer className="stats">Ada {totalItems} barang di daftar belanjaan, {checkedItems} barang sudah dibeli ({percentage}%)</footer>;
  }