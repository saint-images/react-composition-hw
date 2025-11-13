import "./App.css";
import type { News, Stock, Tool } from "./types.ts";
import NewsSection from "./composition/NewsSection.tsx";
import SearchSection from "./composition/SearchSection";
import MainBanner from "./composition/MainBanner";
import WidgetsSection from "./composition/WidgetsSection.tsx";

function App() {
  const news: News[] = [
    {
      link: "/",
      title: "News 1",
      icon: "https://cdn-icons-png.freepik.com/256/13075/13075200.png",
    },
    {
      link: "/",
      title: "News 2",
      icon: "https://cdn-icons-png.freepik.com/256/13075/13075200.png",
    },
    {
      link: "/",
      title: "News 3",
      icon: "https://cdn-icons-png.freepik.com/256/13075/13075200.png",
    },
    {
      link: "/",
      title: "News 4",
      icon: "https://cdn-icons-png.freepik.com/256/13075/13075200.png",
    },
    {
      link: "/",
      title: "News 5",
      icon: "https://cdn-icons-png.freepik.com/256/13075/13075200.png",
    },
  ];

  const stocks: Stock[] = [
    {
      title: "USD MOEX",
      price: 63.52,
      change: "+0.09",
    },
    {
      title: "EUR MOEX",
      price: 70.86,
      change: "+0.14",
    },
    {
      title: "Нефть",
      price: 64.90,
      change: "+1.63%",
    },
  ];

  const tools: Tool[] = [
    { title: "Видео", link: "/" },
    { title: "Картинки", link: "/" },
    { title: "Новости", link: "/" },
    { title: "Карты", link: "/" },
    { title: "Маркет", link: "/" },
    { title: "Переводчик", link: "/" },
    { title: "Эфир", link: "/" },
  ];

  return (
    <div className="app">
      <NewsSection news={news} stocks={stocks} />
      <SearchSection tools={tools} />
      <MainBanner image="https://i.pinimg.com/736x/fd/2e/16/fd2e16de809e4727308251edf81a2831.jpg" link="/" />
      <WidgetsSection />
      {/*для простоты (чтобы не перегружать App кучей переменных)*/}
      {/*данные для виджетов буду передавать прямо из WidgetsSection :)*/}
    </div>
  )
}

export default App;
