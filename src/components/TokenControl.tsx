import { Navigate } from "react-router-dom";

interface TokenControlProps {
    children: React.ReactNode;
}


const TokenControl = ({children}: TokenControlProps) => {
    const token = localStorage.getItem("token");

    if (!token){
        return <Navigate to = "/" replace />
    }
     
    return children;
}

export default TokenControl;