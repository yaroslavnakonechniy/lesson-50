import { Link, Outlet } from "react-router-dom"

export const Layout = () => {
    return(
        <>
            <p>
                <Link to="/useMemo">|UseMemo|</Link>
            </p>

            <hr />
            <Outlet/>
        </>
    )
}