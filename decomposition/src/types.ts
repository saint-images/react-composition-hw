export type News = {
  title: string;
  link: string;
  icon: string;
}

export type Stock = {
  title: string;
  price: number;
  change: string;
}

export type Tool = {
  title: string;
  link: string;
};

export type PopularLink = {
  title: string;
  link: string;
  description: string;
};

export type TVScheduleItem = {
  time: string;
  link: string;
  title: string;
  channel: string;
};

export type LiveStream = {
  link: string;
  title: string;
  channel: string;
};
