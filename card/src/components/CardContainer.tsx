import type {ReactNode} from "react";

import { type PropsWithChildren } from "react";

type CardContainerProps = {
  children?: ReactNode | undefined;
};

function CardContainer({ children }: PropsWithChildren) {
  return <div className="card">
    {children}
  </div>;
}

export default CardContainer;
