import HeaderUp from "./HeaderUp"
import HeaderDown from "./HeaderDown"

import { getSession } from '@/lib/auth'
async function Header(){
  const session = await getSession();
  const userPhone = session?.user.phone ?? null;
  const userId = session?.userId ?? null;

    return(
    <>
        <HeaderUp userPhone={userPhone} userId={userId} />
        <HeaderDown isAdmin={session?.isAdmin ?? false} />
    </>
    )
}
export default Header
