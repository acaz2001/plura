//6:11:10
import Unauthorized from '@/components/unauthorized'
import { getAuthUserDetails, verifyAndAcceptInvitation } from '@/lib/queries'
import { redirect } from 'next/navigation'
import React from 'react'

type Props = {
    //code dolazi iz stripe
    //kada povezemo stripe kada se user vrati na ovu stranicu nakon sto je povezala svoj stripe nalog
    //imacemo accres za state
    //state je zapravo subaccountId na koji ih saljemo 
    //code je potreban da uradi log da zavrsi ceo auth proces
  searchParams: { state: string; code: string }
}

//prvo radimo logicu check in if user is verified
//da li imaju agencyid koji im je dodat 
//ako nemaju onda ih saljemo na anauthorized page 
//ako udju na ovu stranicu onda trazimo njihov prvi subaccount i saljemo ih na taj subacc
const SubAccountMainPage = async ({ searchParams }: Props) => {
  const agencyId = await verifyAndAcceptInvitation()

  if (!agencyId) {
    return <Unauthorized />
  }

  const user = await getAuthUserDetails()
  if (!user) return

  const getFirstSubaccountWithAccess = user.Permissions.find(
    (permission) => permission.access === true
  )

  if (searchParams.state) {
    const statePath = searchParams.state.split('___')[0]
    const stateSubaccountId = searchParams.state.split('___')[1]
    if (!stateSubaccountId) return <Unauthorized />
    return redirect(
      `/subaccount/${stateSubaccountId}/${statePath}?code=${searchParams.code}`
    )
  }

  if (getFirstSubaccountWithAccess) {
    return redirect(`/subaccount/${getFirstSubaccountWithAccess.subAccountId}`)
  }

  return <Unauthorized />
}

export default SubAccountMainPage
