import AgencyDetails from '@/components/forms/AgencyDetails'
import { getAuthUserDetails, verifyAndAcceptInvitation } from '@/lib/queries'
import { currentUser } from '@clerk/nextjs'
import { Plan } from '@prisma/client'
import { redirect } from 'next/navigation'
import React from 'react'

//state:string je za stripe

const AgencyPage = async ({
  searchParams,
}: {
  searchParams: { plan: Plan; state: string; code: string }
}) => {

    //const authUser = await currentUser()
  //if(!authUser) return redirect('/sign-in') 
  //get users details moramo da vidimo kakva odobrenja useri imaju
  //i na osnovu toga ih saljemo u subaccount ili na agency

  //sta ako user posalje invation necemo da pravimo account za njega moramo da odradimo logiku pre toga
  //agencyId gleda da li user ima taj account gleda da li ima agencyID 


  const agencyId = await verifyAndAcceptInvitation()
  console.log(agencyId)

  //get the users details
    //moramo da pretrazimo da li imamo agency id
  //ako imamo onda ih saljemo na tu stranicu
  //ako nemamo onda ih saljemo na creation page formu gde mogu napraviti 
  //pre nego sto ih posaljemo na taj agency 
  //moramo da proverimo da li je on subaccount user 

  const user = await getAuthUserDetails()
  if (agencyId) {
    if (user?.role === 'SUBACCOUNT_GUEST' || user?.role === 'SUBACCOUNT_USER') {
      return redirect('/subaccount')
    } else if (user?.role === 'AGENCY_OWNER' || user?.role === 'AGENCY_ADMIN') {
      if (searchParams.plan) {
        return redirect(`/agency/${agencyId}/billing?plan=${searchParams.plan}`)
      }
      if (searchParams.state) {
        const statePath = searchParams.state.split('___')[0]
        const stateAgencyId = searchParams.state.split('___')[1]
        if (!stateAgencyId) return <div>Not authorized</div>
        return redirect(
          `/agency/${stateAgencyId}/${statePath}?code=${searchParams.code}`
          //code- kada ga primimo kod moramo da potvrdimo da je uspesno a ovaj code je to sto ce potvrditi sa stripom 2:04:16 

        )
      } else return redirect(`/agency/${agencyId}`)
    } else {
      return <div>Not authorized</div>
    }
  }
  //return vraca ako sve ovo gore bude na kraju faild da nemaju subaccount agenc... 
//mi im onda omogucavamo da naprave agency za njih
  const authUser = await currentUser()
  return (
    <div className="flex justify-center items-center mt-4">
      <div className="max-w-[850px] border-[1px] p-4 rounded-xl">
        <h1 className="text-4xl"> Create An Agency</h1>
        <AgencyDetails
          data={{ companyEmail: authUser?.emailAddresses[0].emailAddress }}
        />
      </div>
    </div>
  )
}

export default AgencyPage
