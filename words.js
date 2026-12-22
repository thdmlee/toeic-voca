// 한 줄 = 단어|품사|뜻|예문(*표제어*)|해석.  50줄마다 Day 하나. 새 단어는 맨 아래에 추가하세요.
const RAW = `
expedite|동|신속히 처리하다|We paid an extra fee to *expedite* the shipment.|배송을 신속히 처리하기 위해 추가 요금을 냈습니다.
reimburse|동|상환하다, 환급하다|The company will *reimburse* you for all travel expenses.|회사가 모든 출장비를 환급해 드릴 것입니다.
tentative|형|잠정적인|A *tentative* schedule has been sent to all speakers.|잠정 일정이 모든 연사에게 발송되었습니다.
comply|동|(규정을) 준수하다, 따르다|All contractors must *comply* with the safety regulations.|모든 도급업체는 안전 규정을 준수해야 합니다.
adjacent|형|인접한|The parking garage is *adjacent* to the main building.|주차장은 본관에 인접해 있습니다.
exceed|동|초과하다, 넘어서다|Quarterly sales *exceeded* our expectations.|분기 매출이 우리의 예상을 넘어섰습니다.
prospective|형|장래의, 유망한|We held an open house for *prospective* tenants.|예비 세입자들을 위해 공개 행사를 열었습니다.
invoice|명|송장, 청구서|Please pay the *invoice* within thirty days.|30일 이내에 청구서 금액을 지불해 주세요.
thoroughly|부|철저히, 꼼꼼히|Review the contract *thoroughly* before signing it.|서명하기 전에 계약서를 꼼꼼히 검토하세요.
postpone|동|연기하다|The outdoor concert was *postponed* because of heavy rain.|폭우로 야외 콘서트가 연기되었습니다.
eligible|형|자격이 있는|Full-time employees are *eligible* for paid leave.|정규직 직원은 유급 휴가를 받을 자격이 있습니다.
allocate|동|배정하다, 할당하다|More funds were *allocated* to the marketing department.|마케팅 부서에 더 많은 자금이 배정되었습니다.
discrepancy|명|불일치, 차이|The accountant found a *discrepancy* between the two reports.|회계사가 두 보고서 사이의 불일치를 발견했습니다.
renowned|형|유명한, 명성 있는|The keynote speaker is a *renowned* architect.|기조연설자는 유명한 건축가입니다.
implement|동|시행하다|The new policy will be *implemented* next month.|새 정책은 다음 달에 시행될 것입니다.
inventory|명|재고, 재고 목록|The store checks its *inventory* every Friday.|그 매장은 매주 금요일에 재고를 점검합니다.
substantial|형|상당한|The firm made a *substantial* investment in new equipment.|그 회사는 새 장비에 상당한 투자를 했습니다.
designated|형|지정된|Smoking is allowed only in *designated* areas.|흡연은 지정된 구역에서만 허용됩니다.
endorse|동|지지하다, (상품을) 추천하다|A famous athlete agreed to *endorse* our running shoes.|유명 운동선수가 우리 러닝화를 홍보하기로 했습니다.
temporarily|부|일시적으로|The elevator is *temporarily* out of service.|엘리베이터는 일시적으로 운행이 중단되었습니다.
vendor|명|판매업체, 노점상|We are looking for a new office supply *vendor*.|새로운 사무용품 공급업체를 찾고 있습니다.
retain|동|유지하다, 보유하다|Please *retain* your receipt for your records.|기록용으로 영수증을 보관해 주세요.
comprehensive|형|포괄적인, 종합적인|The clinic offers a *comprehensive* health checkup.|그 병원은 종합 건강 검진을 제공합니다.
relocate|동|이전하다|The headquarters will *relocate* to Singapore next year.|본사는 내년에 싱가포르로 이전할 것입니다.
proceeds|명|수익금|All *proceeds* from the auction will go to local schools.|경매 수익금 전액은 지역 학교에 전달됩니다.
deadline|명|마감 기한|The *deadline* for applications is March 31.|지원 마감일은 3월 31일입니다.
outstanding|형|뛰어난; 미지불된|You have an *outstanding* balance of 200 dollars.|미지불 잔액이 200달러 있습니다.
simultaneously|부|동시에|The product was launched *simultaneously* in ten countries.|그 제품은 10개국에서 동시에 출시되었습니다.
collaborate|동|협력하다|Two design teams *collaborated* on the project.|두 디자인 팀이 그 프로젝트에 협력했습니다.
warranty|명|품질 보증(서)|The refrigerator comes with a two-year *warranty*.|그 냉장고는 2년 보증이 제공됩니다.
prominent|형|저명한; 눈에 잘 띄는|She is a *prominent* figure in the publishing industry.|그 사람은 출판업계의 저명한 인물입니다.
anticipate|동|예상하다, 기대하다|We *anticipate* a large turnout at the trade fair.|무역 박람회에 많은 참가자가 올 것으로 예상합니다.
amenity|명|편의 시설|The hotel's *amenities* include a pool and a gym.|그 호텔의 편의 시설에는 수영장과 헬스장이 포함됩니다.
incur|동|(비용을) 발생시키다, 물게 되다|Late payments will *incur* an additional charge.|연체 시 추가 요금이 발생합니다.
mandatory|형|의무적인|Attendance at the safety training is *mandatory*.|안전 교육 참석은 의무입니다.
approximately|부|대략|The flight takes *approximately* nine hours.|비행은 대략 9시간 걸립니다.
turnover|명|이직률; 매출액|High employee *turnover* increases training costs.|높은 직원 이직률은 교육비를 증가시킵니다.
resume|동|재개하다|Normal train service will *resume* at noon.|정상 열차 운행은 정오에 재개될 것입니다.
feasible|형|실현 가능한|The engineers believe the plan is technically *feasible*.|엔지니어들은 그 계획이 기술적으로 실현 가능하다고 봅니다.
itinerary|명|여행 일정표|Your *itinerary* includes a visit to the Osaka factory.|귀하의 일정에는 오사카 공장 방문이 포함되어 있습니다.
waive|동|(권리·요금을) 면제하다, 포기하다|The bank agreed to *waive* the service fee.|은행이 서비스 수수료를 면제해 주기로 했습니다.
preliminary|형|예비의|The *preliminary* results of the survey are encouraging.|설문의 예비 결과는 고무적입니다.
merchandise|명|상품|Damaged *merchandise* may be returned within a week.|손상된 상품은 일주일 이내에 반품할 수 있습니다.
strictly|부|엄격히|Photography is *strictly* prohibited in the gallery.|미술관 내 사진 촬영은 엄격히 금지됩니다.
supervise|동|감독하다|Mr. Han *supervises* a team of twelve technicians.|한 씨는 12명의 기술자로 이루어진 팀을 감독합니다.
acquisition|명|인수; 습득|The *acquisition* of the smaller firm was completed in May.|소규모 회사의 인수가 5월에 완료되었습니다.
durable|형|내구성 있는|These suitcases are made of *durable* materials.|이 여행 가방들은 내구성 있는 소재로 만들어졌습니다.
notify|동|알리다, 통지하다|Please *notify* us of any change in your address.|주소가 변경되면 저희에게 알려 주세요.
venue|명|행사 장소|The *venue* can accommodate up to 500 guests.|그 행사장은 최대 500명의 손님을 수용할 수 있습니다.
consecutive|형|연속적인|Profits have risen for five *consecutive* quarters.|이익이 5분기 연속으로 증가했습니다.
accommodate|동|수용하다; (요구에) 맞추다|The new terminal can *accommodate* larger aircraft.|새 터미널은 더 큰 항공기를 수용할 수 있습니다.
lucrative|형|수익성이 좋은|The company signed a *lucrative* contract with a hotel chain.|그 회사는 호텔 체인과 수익성 좋은 계약을 맺었습니다.
subsequent|형|그 다음의, 이후의|*Subsequent* meetings will be held online.|이후의 회의는 온라인으로 열릴 것입니다.
facilitate|동|용이하게 하다|The new software will *facilitate* communication between branches.|새 소프트웨어는 지점 간의 소통을 용이하게 할 것입니다.
reluctant|형|꺼리는, 주저하는|Some customers are *reluctant* to share personal information.|일부 고객은 개인 정보를 공유하기를 꺼립니다.
expire|동|만료되다|Your membership will *expire* at the end of the month.|귀하의 회원 자격은 월말에 만료됩니다.
revenue|명|수입, 매출|Advertising *revenue* rose by 15 percent last year.|작년에 광고 수입이 15퍼센트 증가했습니다.
promptly|부|즉시; 정각에|The tour will begin *promptly* at 9 a.m.|투어는 오전 9시 정각에 시작합니다.
versatile|형|다용도의, 다재다능한|This *versatile* tool can be used indoors and outdoors.|이 다용도 도구는 실내외에서 사용할 수 있습니다.
withdraw|동|인출하다; 철회하다|You can *withdraw* cash from any of our machines.|저희 기기 어디서나 현금을 인출할 수 있습니다.
compensation|명|보상(금)|Passengers received *compensation* for the delayed flight.|승객들은 지연된 항공편에 대한 보상을 받았습니다.
initiative|명|계획; 주도권|The city launched an *initiative* to reduce plastic waste.|시는 플라스틱 쓰레기를 줄이기 위한 계획을 시작했습니다.
predecessor|명|전임자; 이전 모델|The new phone is much lighter than its *predecessor*.|새 전화기는 이전 모델보다 훨씬 가볍습니다.
obtain|동|얻다, 획득하다|Visitors must *obtain* a pass at the front desk.|방문객은 안내 데스크에서 출입증을 받아야 합니다.
confidential|형|기밀의|Client records must be kept *confidential*.|고객 기록은 기밀로 유지되어야 합니다.
enroll|동|등록하다|More than fifty employees *enrolled* in the language course.|50명이 넘는 직원이 어학 강좌에 등록했습니다.
negligible|형|무시할 만한, 미미한|The price difference between the two models is *negligible*.|두 모델의 가격 차이는 미미합니다.
subscription|명|구독|Your *subscription* will be renewed automatically.|귀하의 구독은 자동으로 갱신됩니다.
exclusively|부|독점적으로, 오로지|This discount is offered *exclusively* to members.|이 할인은 회원에게만 제공됩니다.
stipulate|동|규정하다, 명시하다|The lease *stipulates* that pets are not allowed.|임대 계약서에는 반려동물이 허용되지 않는다고 명시되어 있습니다.
intact|형|온전한, 손상되지 않은|The fragile items arrived *intact*.|깨지기 쉬운 물건들이 온전하게 도착했습니다.
contingency|명|만일의 사태|We need a *contingency* plan in case the supplier fails to deliver.|공급업체가 납품하지 못할 경우에 대비한 비상 계획이 필요합니다.
adhere|동|(규칙을) 고수하다, 지키다|Staff must *adhere* to the dress code at all times.|직원은 항상 복장 규정을 지켜야 합니다.
subordinate|명|부하 직원|A good manager listens to his or her *subordinates*.|좋은 관리자는 부하 직원의 말에 귀를 기울입니다.
attribute|동|~의 결과로 여기다|The CEO *attributed* the success to teamwork.|최고경영자는 성공을 팀워크 덕분으로 돌렸습니다.
complimentary|형|무료의; 칭찬하는|Guests can enjoy a *complimentary* breakfast.|투숙객은 무료 조식을 즐길 수 있습니다.
complement|동|보완하다, 잘 어울리다|The sauce *complements* the flavor of the grilled fish.|그 소스는 구운 생선의 풍미와 잘 어울립니다.
defective|형|결함이 있는|*Defective* items will be replaced free of charge.|결함이 있는 제품은 무료로 교환해 드립니다.
drastically|부|급격히, 대폭|The new system *drastically* reduced processing time.|새 시스템은 처리 시간을 대폭 줄였습니다.
personnel|명|직원; 인사과|Only authorized *personnel* may enter the laboratory.|허가된 직원만 실험실에 들어갈 수 있습니다.
commence|동|시작되다, 시작하다|Construction will *commence* in early spring.|공사는 초봄에 시작될 것입니다.
surplus|명|잉여, 흑자|The *surplus* was donated to a food bank.|남은 물량은 푸드 뱅크에 기부되었습니다.
diligent|형|근면한, 성실한|Thanks to our *diligent* staff, the work was finished early.|성실한 직원들 덕분에 일이 일찍 끝났습니다.
unanimously|부|만장일치로|The board *unanimously* approved the merger.|이사회는 합병을 만장일치로 승인했습니다.
disrupt|동|방해하다, 중단시키다|Road repairs may *disrupt* traffic this weekend.|도로 보수로 이번 주말 교통에 지장이 있을 수 있습니다.
premises|명|(건물이 딸린) 부지, 구내|Food is not allowed on the *premises*.|구내에서는 음식물이 허용되지 않습니다.
evaluate|동|평가하다|Managers *evaluate* employee performance twice a year.|관리자들은 1년에 두 번 직원 성과를 평가합니다.
persuasive|형|설득력 있는|She gave a *persuasive* presentation to the investors.|그 발표자는 투자자들에게 설득력 있는 발표를 했습니다.
alternative|명|대안|Video meetings are a good *alternative* to business trips.|화상 회의는 출장의 좋은 대안입니다.
periodically|부|주기적으로|The filters should be replaced *periodically*.|필터는 주기적으로 교체되어야 합니다.
assess|동|평가하다, 산정하다|An expert will *assess* the damage to the roof.|전문가가 지붕의 손상을 평가할 것입니다.
patronage|명|(고객의) 애용, 후원|We thank you for your continued *patronage*.|지속적인 애용에 감사드립니다.
inquiry|명|문의|All *inquiries* should be sent to the customer service team.|모든 문의는 고객 서비스 팀으로 보내야 합니다.
extensive|형|광범위한, 폭넓은|The candidate has *extensive* experience in finance.|그 지원자는 금융 분야에 폭넓은 경험이 있습니다.
consolidate|동|통합하다, 강화하다|The company will *consolidate* its three warehouses into one.|회사는 세 개의 창고를 하나로 통합할 것입니다.
accordingly|부|그에 따라|The budget was cut, and the plans were changed *accordingly*.|예산이 삭감되었고 계획도 그에 따라 변경되었습니다.
appraisal|명|평가, 감정|Annual performance *appraisals* take place in December.|연간 성과 평가는 12월에 실시됩니다.
halt|동|중단시키다, 멈추다|Production was *halted* due to a power failure.|정전으로 생산이 중단되었습니다.
detour|명|우회로|Drivers should take a *detour* around the construction site.|운전자들은 공사 현장을 돌아 우회해야 합니다.
equivalent|형|동등한|Applicants need a degree or *equivalent* work experience.|지원자는 학위 또는 그에 상응하는 경력이 필요합니다.
diversify|동|다양화하다, 다각화하다|The food maker plans to *diversify* its product line.|그 식품업체는 제품군을 다양화할 계획입니다.
bid|명|입찰|Three companies submitted *bids* for the bridge project.|세 회사가 교량 프로젝트에 입찰했습니다.
stringent|형|엄격한|Our products undergo *stringent* quality tests.|저희 제품은 엄격한 품질 검사를 거칩니다.
oversee|동|감독하다|Ms. Ortiz will *oversee* the renovation project.|오티즈 씨가 보수 공사 프로젝트를 감독할 것입니다.
considerably|부|상당히|Fuel prices have dropped *considerably* since June.|6월 이후 연료 가격이 상당히 떨어졌습니다.
beverage|명|음료|*Beverages* will be served during the intermission.|휴식 시간에 음료가 제공될 것입니다.
rectify|동|바로잡다, 시정하다|We will *rectify* the billing error immediately.|청구 오류를 즉시 바로잡겠습니다.
obsolete|형|구식의, 더 이상 쓸모없는|The old printers have become *obsolete*.|그 오래된 프린터들은 구식이 되었습니다.
clientele|명|고객층|The restaurant attracts an international *clientele*.|그 식당은 국제적인 고객층을 끌어들입니다.
undergo|동|겪다, 받다|The museum will *undergo* major repairs this winter.|박물관은 올겨울 대규모 보수를 받을 것입니다.
courteous|형|공손한, 정중한|The staff were helpful and *courteous*.|직원들은 도움이 되고 정중했습니다.
fluctuate|동|변동하다, 오르내리다|Exchange rates *fluctuate* from day to day.|환율은 날마다 변동합니다.
remittance|명|송금(액)|Please send your *remittance* to the address below.|아래 주소로 송금액을 보내 주세요.
solely|부|오로지, 단독으로|The tenant is *solely* responsible for the utility bills.|공과금은 전적으로 세입자의 책임입니다.
utilize|동|활용하다|Employees are encouraged to *utilize* the online library.|직원들은 온라인 도서관을 활용하도록 권장됩니다.
pending|형|미정인, 처리 대기 중인|Your request is still *pending* approval.|귀하의 요청은 아직 승인 대기 중입니다.
liaison|명|연락 담당자|She serves as a *liaison* between the two departments.|그 직원은 두 부서 사이의 연락 담당자 역할을 합니다.
suspend|동|(일시) 중단하다|Ferry service was *suspended* because of strong winds.|강풍으로 페리 운항이 중단되었습니다.
imperative|형|반드시 필요한|It is *imperative* that all data be backed up daily.|모든 데이터를 매일 백업하는 것이 반드시 필요합니다.
dividend|명|배당금|Shareholders will receive a *dividend* in April.|주주들은 4월에 배당금을 받을 것입니다.
recruit|동|채용하다, 모집하다|The hospital is *recruiting* additional nurses.|그 병원은 간호사를 추가로 채용하고 있습니다.
adversely|부|불리하게, 부정적으로|The strike *adversely* affected holiday sales.|파업은 연휴 매출에 부정적인 영향을 미쳤습니다.
perishable|형|상하기 쉬운|*Perishable* foods must be kept refrigerated.|상하기 쉬운 식품은 냉장 보관해야 합니다.
detach|동|떼어 내다, 분리하다|*Detach* the lower portion of the form and return it.|양식의 아랫부분을 떼어 내어 반송해 주세요.
ordinance|명|조례, 법령|A new city *ordinance* limits noise after 10 p.m.|새로운 시 조례는 밤 10시 이후의 소음을 제한합니다.
verify|동|확인하다, 입증하다|Please *verify* your account number before proceeding.|진행하기 전에 계좌 번호를 확인해 주세요.
affordable|형|(가격이) 적당한|The company provides *affordable* housing for young families.|그 회사는 젊은 가족에게 적당한 가격의 주택을 제공합니다.
hesitant|형|망설이는|Investors are *hesitant* to put money into the project.|투자자들은 그 프로젝트에 돈을 넣기를 망설입니다.
deduct|동|공제하다|Taxes are *deducted* from your monthly salary.|세금은 월급에서 공제됩니다.
milestone|명|중요한 단계, 획기적인 사건|Opening the 100th store was a *milestone* for the brand.|100번째 매장 개점은 그 브랜드에 획기적인 사건이었습니다.
respectively|부|각각|Kim and Lee were named manager and director, *respectively*.|김 씨와 이 씨는 각각 매니저와 이사로 임명되었습니다.
convene|동|(회의를) 소집하다, 모이다|The committee will *convene* on Thursday morning.|위원회는 목요일 아침에 소집됩니다.
credentials|명|자격(증), 자격 증명|Her *credentials* made her the ideal candidate.|그 지원자는 자격 면에서 이상적인 후보였습니다.
vacant|형|비어 있는|The office on the third floor has been *vacant* for months.|3층 사무실은 몇 달째 비어 있습니다.
streamline|동|간소화하다|The new app *streamlines* the ordering process.|새 앱은 주문 과정을 간소화합니다.
endeavor|명|노력, 시도|We wish you success in your future *endeavors*.|앞으로 하시는 일에 성공을 기원합니다.
mutually|부|상호 간에, 서로|They reached a *mutually* beneficial agreement.|그들은 상호 이익이 되는 합의에 도달했습니다.
revise|동|수정하다, 개정하다|The editor asked the author to *revise* the final chapter.|편집자는 저자에게 마지막 장을 수정해 달라고 요청했습니다.
shortage|명|부족|A *shortage* of parts delayed the assembly line.|부품 부족으로 조립 라인이 지연되었습니다.
innovative|형|혁신적인|The award recognizes *innovative* packaging designs.|그 상은 혁신적인 포장 디자인을 표창합니다.
dispatch|동|발송하다, 파견하다|A technician will be *dispatched* to your office today.|기술자가 오늘 귀하의 사무실로 파견될 것입니다.
restrict|동|제한하다|Access to the server room is *restricted* to IT staff.|서버실 출입은 IT 직원으로 제한됩니다.
probationary|형|수습의|New employees have a three-month *probationary* period.|신입 직원에게는 3개월의 수습 기간이 있습니다.
audit|명|회계 감사|An outside firm conducts an *audit* every year.|외부 회사가 매년 회계 감사를 실시합니다.
markedly|부|눈에 띄게, 현저하게|Customer satisfaction has improved *markedly*.|고객 만족도가 눈에 띄게 향상되었습니다.
allegedly|부|(확인되지 않았으나) 전해진 바에 의하면|The former partner *allegedly* broke the agreement.|전 파트너가 합의를 어긴 것으로 전해졌습니다.
hazardous|형|위험한|*Hazardous* chemicals must be labeled clearly.|위험한 화학 물질은 명확하게 라벨을 붙여야 합니다.
forfeit|동|몰수당하다, 상실하다|If you cancel late, you will *forfeit* your deposit.|늦게 취소하면 보증금을 잃게 됩니다.
overdue|형|기한이 지난|A fine is charged for *overdue* library books.|반납 기한이 지난 도서관 책에는 벌금이 부과됩니다.
testimonial|명|추천의 글, 고객 후기|The website features *testimonials* from satisfied customers.|그 웹사이트는 만족한 고객들의 후기를 싣고 있습니다.
reconcile|동|(계정을) 대조하여 맞추다; 조화시키다|The clerk *reconciles* the accounts at the end of each month.|그 직원은 매월 말 계정을 대조해 맞춥니다.
curb|동|억제하다|The government took steps to *curb* inflation.|정부는 인플레이션을 억제하기 위한 조치를 취했습니다.
authorize|동|권한을 부여하다, 인가하다|Only the director can *authorize* large purchases.|이사만이 고액 구매를 승인할 수 있습니다.
transition|명|전환, 이행|The *transition* to the new payroll system went smoothly.|새 급여 시스템으로의 전환은 순조롭게 진행되었습니다.
ample|형|충분한, 넉넉한|There is *ample* parking behind the restaurant.|식당 뒤에 충분한 주차 공간이 있습니다.
tenant|명|세입자|*Tenants* must give two months' notice before moving out.|세입자는 이사 나가기 두 달 전에 통보해야 합니다.
enhance|동|향상시키다, 높이다|Good lighting can *enhance* the look of a store.|좋은 조명은 매장의 외관을 돋보이게 할 수 있습니다.
inadvertently|부|무심코, 실수로|The assistant *inadvertently* deleted the file.|그 비서는 실수로 파일을 삭제했습니다.
quota|명|할당량|The sales team met its *quota* two weeks early.|영업팀은 할당량을 2주 일찍 달성했습니다.
foster|동|조성하다, 육성하다|Team lunches help *foster* good relationships at work.|팀 점심은 직장에서 좋은 관계를 조성하는 데 도움이 됩니다.
apparent|형|분명한, 명백한|It became *apparent* that more staff were needed.|더 많은 직원이 필요하다는 것이 분명해졌습니다.
deteriorate|동|악화되다|The condition of the road has *deteriorated* over the years.|그 도로의 상태는 수년에 걸쳐 악화되었습니다.
receptionist|명|접수 담당자|The *receptionist* will direct you to the meeting room.|접수 담당자가 회의실로 안내해 드릴 것입니다.
concise|형|간결한|Keep your cover letter clear and *concise*.|자기소개서는 명확하고 간결하게 쓰세요.
terminate|동|종료하다, 해지하다|Either party may *terminate* the contract with written notice.|어느 한쪽이든 서면 통지로 계약을 해지할 수 있습니다.
seldom|부|좀처럼 ~않다|The manager is *seldom* late for meetings.|그 매니저는 회의에 좀처럼 늦지 않습니다.
installment|명|할부금, 분할 불입금|You can pay for the furniture in six *installments*.|가구 대금을 6회 할부로 지불할 수 있습니다.
adequate|형|충분한, 적절한|The hall does not have *adequate* seating for everyone.|그 홀에는 모두를 위한 충분한 좌석이 없습니다.
solicit|동|요청하다, 구하다|The charity is *soliciting* donations for the new clinic.|그 자선 단체는 새 진료소를 위한 기부를 요청하고 있습니다.
refrain|동|삼가다|Please *refrain* from using your phone during the performance.|공연 중에는 전화 사용을 삼가 주세요.
itemized|형|항목별로 적은|Please submit an *itemized* list of your expenses.|지출 항목별 목록을 제출해 주세요.
logistics|명|물류; 세부 계획|A *logistics* company handles all of our deliveries.|물류 회사가 우리의 모든 배송을 처리합니다.
dedicated|형|헌신적인, 전념하는|The award honors our most *dedicated* volunteers.|그 상은 가장 헌신적인 자원봉사자들에게 수여됩니다.
speculate|동|추측하다; 투기하다|Analysts *speculate* that the two airlines will merge.|분석가들은 두 항공사가 합병할 것으로 추측합니다.
intermittently|부|간헐적으로|It will rain *intermittently* throughout the afternoon.|오후 내내 간헐적으로 비가 올 것입니다.
proficiency|명|숙련, 능숙함|The job requires *proficiency* in Spanish.|그 일자리는 스페인어 능숙도를 요구합니다.
commend|동|칭찬하다|The mayor *commended* the volunteers for their hard work.|시장은 자원봉사자들의 노고를 칭찬했습니다.
rigorous|형|엄격한, 철저한|Pilots go through *rigorous* training.|조종사들은 엄격한 훈련을 거칩니다.
abundant|형|풍부한|The region has *abundant* natural resources.|그 지역은 천연자원이 풍부합니다.
liable|형|법적 책임이 있는; ~하기 쉬운|The hotel is not *liable* for lost belongings.|호텔은 분실된 소지품에 대해 책임지지 않습니다.
incentive|명|장려책, 인센티브|The company offers *incentives* for meeting sales goals.|회사는 판매 목표를 달성하면 인센티브를 제공합니다.
overlook|동|간과하다; 내려다보다|Do not *overlook* the small print in the contract.|계약서의 작은 글씨를 간과하지 마세요.
readily|부|쉽게, 즉시|Replacement parts are *readily* available online.|교체 부품은 온라인에서 쉽게 구할 수 있습니다.
mediate|동|중재하다|A lawyer was hired to *mediate* the dispute.|분쟁을 중재하기 위해 변호사가 고용되었습니다.
notable|형|주목할 만한|The report shows a *notable* increase in online sales.|그 보고서는 온라인 매출의 주목할 만한 증가를 보여 줍니다.
expenditure|명|지출, 경비|We must reduce unnecessary *expenditures* this year.|올해 불필요한 지출을 줄여야 합니다.
culinary|형|요리의|The chef studied at a *culinary* school in Lyon.|그 셰프는 리옹의 요리 학교에서 공부했습니다.
assemble|동|조립하다; 모으다|The bookshelf is easy to *assemble*.|그 책장은 조립하기 쉽습니다.
nominate|동|지명하다, 후보로 추천하다|You may *nominate* a coworker for the award.|동료를 그 상의 후보로 추천할 수 있습니다.
prior|형|이전의, 사전의|No *prior* experience is necessary for this position.|이 직책에는 이전 경력이 필요하지 않습니다.
depreciation|명|가치 하락, 감가상각|The report accounts for the *depreciation* of the machinery.|그 보고서는 기계의 감가상각을 반영합니다.
unveil|동|공개하다, 발표하다|The automaker will *unveil* its new electric car tomorrow.|그 자동차 회사는 내일 새 전기차를 공개할 것입니다.
closely|부|면밀히; 긴밀히|The two teams work *closely* with each other.|두 팀은 서로 긴밀히 협력합니다.
delegate|동|위임하다|Effective leaders *delegate* tasks to their team members.|유능한 리더는 팀원들에게 업무를 위임합니다.
plummet|동|급락하다|Share prices *plummeted* after the announcement.|발표 후 주가가 급락했습니다.
brochure|명|안내 책자|Our new *brochure* describes all of the tour packages.|새 안내 책자는 모든 투어 상품을 설명합니다.
applicable|형|해당되는, 적용되는|Fill in all the *applicable* sections of the form.|양식에서 해당되는 모든 부분을 작성하세요.
reiterate|동|되풀이하여 말하다|The director *reiterated* the need for better security.|이사는 보안 강화의 필요성을 거듭 말했습니다.
workforce|명|(전) 직원, 노동 인구|The firm plans to expand its *workforce* by ten percent.|그 회사는 직원 수를 10퍼센트 늘릴 계획입니다.
stagnant|형|침체된|Wages have remained *stagnant* for years.|임금은 수년간 정체되어 있습니다.
conform|동|(규칙·기준에) 따르다, 부합하다|All toys must *conform* to safety standards.|모든 장난감은 안전 기준에 부합해야 합니다.
interim|형|임시의, 중간의|Ms. Cole will act as *interim* director until May.|콜 씨가 5월까지 임시 이사를 맡을 것입니다.
exempt|형|면제된|Books are *exempt* from the sales tax.|책은 판매세가 면제됩니다.
scrutinize|동|면밀히 조사하다|Inspectors *scrutinized* every part of the machine.|검사관들은 기계의 모든 부분을 면밀히 조사했습니다.
collateral|명|담보(물)|The owner used the building as *collateral* for the loan.|소유주는 대출 담보로 그 건물을 사용했습니다.
momentarily|부|잠깐; 곧|The website was *momentarily* unavailable.|그 웹사이트는 잠깐 이용할 수 없었습니다.
spacious|형|넓은, 널찍한|The apartment has a *spacious* kitchen.|그 아파트에는 넓은 주방이 있습니다.
adjourn|동|휴회하다, (회의를) 마치다|The meeting was *adjourned* at five o'clock.|회의는 5시에 끝났습니다.
precaution|명|예방 조치|Workers wear helmets as a safety *precaution*.|근로자들은 안전 예방 조치로 헬멧을 착용합니다.
arise|동|발생하다|Contact the help desk if any problems *arise*.|문제가 발생하면 업무 지원 센터에 연락하세요.
superb|형|훌륭한, 최상의|The hotel is known for its *superb* service.|그 호텔은 훌륭한 서비스로 알려져 있습니다.
accountable|형|책임이 있는|Each manager is *accountable* for the team's budget.|각 매니저는 팀 예산에 대한 책임이 있습니다.
offset|동|상쇄하다|Higher sales helped *offset* the rise in material costs.|매출 증가가 자재비 상승을 상쇄하는 데 도움이 되었습니다.
retailer|명|소매업자, 소매업체|The *retailer* operates forty stores nationwide.|그 소매업체는 전국에 40개 매장을 운영합니다.
steadily|부|꾸준히|Demand for organic food is growing *steadily*.|유기농 식품에 대한 수요가 꾸준히 증가하고 있습니다.
lease|명|임대차 계약|The *lease* on the office expires in August.|사무실 임대차 계약은 8월에 만료됩니다.
inaugurate|동|개시하다, 취임시키다|The airline *inaugurated* direct flights to Lisbon.|그 항공사는 리스본 직항편 운항을 개시했습니다.
skeptical|형|회의적인|Some experts are *skeptical* about the sales forecast.|일부 전문가들은 매출 전망에 회의적입니다.
adjust|동|조정하다, 적응하다|You can *adjust* the height of the chair.|의자의 높이를 조정할 수 있습니다.
renovation|명|보수, 개조|The library is closed for *renovation*.|도서관은 보수 공사로 문을 닫았습니다.
deliberately|부|의도적으로, 신중히|The article was *deliberately* kept short.|그 기사는 의도적으로 짧게 유지되었습니다.
allowance|명|수당; 허용량|Employees receive a daily meal *allowance* on business trips.|직원들은 출장 시 일일 식비 수당을 받습니다.
constitute|동|구성하다, ~에 해당하다|Exports *constitute* half of the company's sales.|수출은 회사 매출의 절반을 차지합니다.
vulnerable|형|취약한|Older computers are *vulnerable* to security threats.|구형 컴퓨터는 보안 위협에 취약합니다.
generate|동|창출하다, 발생시키다|The event *generated* a lot of interest in our brand.|그 행사는 우리 브랜드에 대한 많은 관심을 불러일으켰습니다.
bulk|명|대량; 대부분|We offer discounts on orders placed in *bulk*.|대량 주문에 대해 할인을 제공합니다.
outline|동|개요를 설명하다|The memo *outlines* the new vacation policy.|그 회람은 새로운 휴가 정책을 개략적으로 설명합니다.
ongoing|형|진행 중인|Negotiations with the supplier are still *ongoing*.|공급업체와의 협상이 아직 진행 중입니다.
rebate|명|부분 환불, 리베이트|Customers can claim a 50-dollar *rebate* by mail.|고객은 우편으로 50달러의 부분 환불을 신청할 수 있습니다.
unprecedented|형|전례 없는|The film enjoyed *unprecedented* success overseas.|그 영화는 해외에서 전례 없는 성공을 거두었습니다.
curtail|동|축소하다, 삭감하다|The firm had to *curtail* its advertising budget.|그 회사는 광고 예산을 축소해야 했습니다.
correspondence|명|서신, 편지|All *correspondence* should be addressed to the manager.|모든 서신은 매니저 앞으로 보내야 합니다.
presumably|부|아마, 짐작건대|The package was *presumably* sent to the wrong address.|그 소포는 아마 잘못된 주소로 보내졌을 것입니다.
alleviate|동|완화하다|A new subway line will *alleviate* traffic congestion.|새 지하철 노선이 교통 혼잡을 완화할 것입니다.
transaction|명|거래|A small fee applies to each *transaction*.|거래마다 소액의 수수료가 적용됩니다.
favorable|형|호의적인, 유리한|The new menu received *favorable* reviews.|새 메뉴는 호의적인 평가를 받았습니다.
nonrefundable|형|환불되지 않는|The registration fee is *nonrefundable*.|등록비는 환불되지 않습니다.
enforce|동|(법·규정을) 시행하다, 집행하다|The city began to *enforce* the new parking rules.|시는 새로운 주차 규정을 시행하기 시작했습니다.
bankruptcy|명|파산|The airline narrowly avoided *bankruptcy*.|그 항공사는 가까스로 파산을 면했습니다.
affiliated|형|제휴한, 계열의|The clinic is *affiliated* with a major university.|그 진료소는 주요 대학과 제휴되어 있습니다.
embark|동|착수하다; 탑승하다|The company is about to *embark* on a new venture.|그 회사는 새로운 사업에 착수하려고 합니다.
exclusion|명|제외|The policy lists several *exclusions* from coverage.|그 보험 증권에는 보장 제외 항목이 여러 개 나열되어 있습니다.
initially|부|처음에|The workshop was *initially* planned for April.|그 워크숍은 처음에 4월로 계획되었습니다.
moderate|형|적당한, 보통의|The hotel offers comfortable rooms at *moderate* prices.|그 호텔은 적당한 가격에 편안한 객실을 제공합니다.
pledge|동|약속하다, 서약하다|The company *pledged* to cut emissions by half.|그 회사는 배출량을 절반으로 줄이겠다고 약속했습니다.
setback|명|차질, 좌절|Despite early *setbacks*, the bridge was finished on time.|초기의 차질에도 불구하고 다리는 제때 완공되었습니다.
tailor|동|맞추다, 조정하다|We *tailor* our services to each client's needs.|저희는 각 고객의 요구에 서비스를 맞춥니다.
apprentice|명|견습생|The bakery is hiring two *apprentices* this summer.|그 제과점은 올여름 견습생 두 명을 채용합니다.
compatible|형|호환되는|The software is *compatible* with most devices.|그 소프트웨어는 대부분의 기기와 호환됩니다.
surpass|동|능가하다, 뛰어넘다|Ticket sales have already *surpassed* last year's total.|티켓 판매량이 이미 작년 총량을 넘어섰습니다.
collectively|부|집단적으로, 공동으로|The staff *collectively* decided on the new schedule.|직원들은 새 일정을 공동으로 결정했습니다.
debris|명|잔해, 쓰레기|Workers cleared the *debris* from the road.|작업자들이 도로에서 잔해를 치웠습니다.
impose|동|부과하다|The city may *impose* a fine for illegal parking.|시는 불법 주차에 벌금을 부과할 수 있습니다.
indicative|형|~을 나타내는|The figures are *indicative* of a strong economy.|그 수치는 튼튼한 경제를 나타냅니다.
custody|명|보관, 관리; 양육권|The documents are in the *custody* of our lawyers.|그 서류들은 저희 변호사들이 보관하고 있습니다.
bolster|동|강화하다, 북돋우다|The campaign helped *bolster* the company's image.|그 캠페인은 회사 이미지를 강화하는 데 도움이 되었습니다.
overwhelmingly|부|압도적으로|Residents voted *overwhelmingly* in favor of the park.|주민들은 공원 조성에 압도적으로 찬성표를 던졌습니다.
memorandum|명|회람, 메모|A *memorandum* about the policy was sent to all staff.|그 정책에 관한 회람이 전 직원에게 발송되었습니다.
prestigious|형|명망 있는, 권위 있는|Her novel won a *prestigious* literary prize.|그 작가의 소설은 권위 있는 문학상을 받았습니다.
inspect|동|점검하다, 검사하다|Engineers *inspect* the elevators once a month.|엔지니어들이 한 달에 한 번 엘리베이터를 점검합니다.
allotment|명|할당(량), 배정|Each department has a fixed *allotment* of supplies.|각 부서에는 정해진 비품 할당량이 있습니다.
timely|형|시기적절한, 때맞춘|Thank you for your *timely* response.|시기적절한 답변에 감사드립니다.
accumulate|동|축적하다, 모으다|Members *accumulate* points with every purchase.|회원은 구매할 때마다 포인트를 적립합니다.
boost|동|증진시키다, 끌어올리다|Free shipping helped *boost* online orders.|무료 배송은 온라인 주문을 늘리는 데 도움이 되었습니다.
warehouse|명|창고|The *warehouse* is located near the harbor.|그 창고는 항구 근처에 있습니다.
frequently|부|자주, 빈번히|Please read the *frequently* asked questions first.|자주 묻는 질문을 먼저 읽어 주세요.
relevant|형|관련 있는|Attach all *relevant* documents to your application.|지원서에 관련 서류를 모두 첨부하세요.
liability|명|법적 책임; 부채|The insurance covers *liability* for accidents at work.|그 보험은 업무 중 사고에 대한 법적 책임을 보장합니다.
abolish|동|폐지하다|The airline decided to *abolish* its baggage fee.|그 항공사는 수하물 요금을 폐지하기로 결정했습니다.
arbitrary|형|임의적인, 자의적인|The deadline seemed *arbitrary* to the staff.|그 마감일은 직원들에게 임의적으로 보였습니다.
niche|명|틈새시장; 꼭 맞는 자리|The shop found a *niche* selling handmade shoes.|그 가게는 수제화를 팔며 틈새시장을 찾았습니다.
subsidiary|명|자회사|The bank opened a *subsidiary* in Vietnam.|그 은행은 베트남에 자회사를 열었습니다.
stipend|명|(정기적으로 지급되는) 수당, 급료|Interns receive a monthly *stipend* for living costs.|인턴은 매달 생활비 명목의 수당을 받습니다.
abruptly|부|갑자기|The live broadcast ended *abruptly*.|생방송이 갑자기 끝났습니다.
viable|형|실행 가능한, 성공할 수 있는|Renting equipment is a *viable* option for small firms.|장비 임대는 소규모 회사에 실행 가능한 선택지입니다.
mitigate|동|완화하다, 줄이다|Regular inspections help *mitigate* the risk of fire.|정기 점검은 화재 위험을 줄이는 데 도움이 됩니다.
procurement|명|조달, 구매|The *procurement* team negotiates with suppliers.|조달팀이 공급업체와 협상합니다.
retrieve|동|되찾다, 회수하다|You can *retrieve* your luggage at carousel four.|4번 수하물 컨베이어에서 짐을 찾으실 수 있습니다.
distinguished|형|저명한, 뛰어난|The guest list includes several *distinguished* scientists.|초대 손님 명단에는 저명한 과학자 여러 명이 포함되어 있습니다.
hospitality|명|환대; 접객(업)|Thank you for your *hospitality* during our stay.|머무는 동안 베풀어 주신 환대에 감사드립니다.
arguably|부|거의 틀림없이|This is *arguably* the best seafood restaurant in town.|이곳은 거의 틀림없이 시내 최고의 해산물 식당입니다.
infringe|동|침해하다, 위반하다|The design may *infringe* on another company's patent.|그 디자인은 다른 회사의 특허를 침해할 수 있습니다.
turnout|명|참가자 수, 투표율|The job fair had a higher *turnout* than expected.|취업 박람회의 참가자 수는 예상보다 많았습니다.
redeem|동|(쿠폰 등을) 상품으로 교환하다|This coupon can be *redeemed* at any of our stores.|이 쿠폰은 저희 매장 어디서나 사용할 수 있습니다.
cautiously|부|조심스럽게, 신중히|Economists are *cautiously* optimistic about next year.|경제학자들은 내년에 대해 조심스럽게 낙관하고 있습니다.
tedious|형|지루한|Entering the data by hand is *tedious* work.|데이터를 손으로 입력하는 것은 지루한 일입니다.
deem|동|~로 여기다, 간주하다|The old bridge was *deemed* unsafe for trucks.|그 오래된 다리는 트럭이 다니기에 안전하지 않은 것으로 간주되었습니다.
blueprint|명|설계도, 청사진|The architect presented the *blueprints* to the client.|건축가가 고객에게 설계도를 제시했습니다.
sustainable|형|지속 가능한|The hotel chain uses *sustainable* building materials.|그 호텔 체인은 지속 가능한 건축 자재를 사용합니다.
disclose|동|공개하다, 밝히다|The terms of the deal were not *disclosed*.|거래 조건은 공개되지 않았습니다.
coverage|명|(보험) 보장 범위; 보도|The plan provides full dental *coverage*.|그 보험은 치과 진료를 전액 보장합니다.
knowledgeable|형|아는 것이 많은, 정통한|Our guides are *knowledgeable* about local history.|저희 가이드들은 지역 역사에 정통합니다.
replenish|동|다시 채우다, 보충하다|The staff *replenish* the shelves every morning.|직원들은 매일 아침 진열대를 다시 채웁니다.
bottleneck|명|병목 (현상), 지체 요인|The packing stage is a *bottleneck* in our production line.|포장 단계는 우리 생산 라인의 병목 구간입니다.
adept|형|능숙한|She is *adept* at handling difficult customers.|그 직원은 까다로운 고객을 응대하는 데 능숙합니다.
relinquish|동|(권리·직위를) 내주다, 포기하다|The founder will *relinquish* control of the company.|창업자는 회사의 경영권을 내려놓을 것입니다.
punctually|부|시간을 엄수하여|Trains on this line run *punctually*.|이 노선의 열차는 정시에 운행됩니다.
attire|명|복장, 의복|Formal *attire* is required for the award ceremony.|시상식에는 정장 차림이 요구됩니다.
seasoned|형|노련한, 경험 많은|The tour is led by a *seasoned* mountain guide.|그 투어는 노련한 산악 가이드가 이끕니다.
acknowledge|동|인정하다; (수령을) 확인해 주다|Please *acknowledge* receipt of this e-mail.|이 이메일을 받으셨음을 확인해 주세요.
illustrate|동|(예를 들어) 설명하다|The chart *illustrates* the growth in sales.|그 도표는 매출 성장을 보여 줍니다.
transfer|동|전근시키다, 옮기다|She was *transferred* to the Tokyo office.|그 직원은 도쿄 사무소로 전근했습니다.
migrate|동|이동하다, 이전하다|We will *migrate* our data to a new server.|우리는 데이터를 새 서버로 이전할 것입니다.
discreet|형|신중한, 조심스러운|Our staff are polite and *discreet*.|저희 직원들은 예의 바르고 신중합니다.
exhausted|형|지친; 고갈된|The crew was *exhausted* after the long flight.|승무원들은 긴 비행 후 지쳤습니다.
colleague|명|동료|I discussed the idea with a *colleague*.|나는 그 아이디어를 동료와 상의했습니다.
worsen|동|악화되다|Traffic *worsens* when it rains.|비가 오면 교통이 악화됩니다.
translate|동|번역하다|The manual was *translated* into Korean.|그 설명서는 한국어로 번역되었습니다.
urban|형|도시의|*Urban* rents continue to climb.|도시의 집세가 계속 오르고 있습니다.
glance|동|힐끗 보다|He *glanced* at the clock and stood up.|그 사람은 시계를 힐끗 보고 일어섰습니다.
majority|명|대다수|The *majority* of members voted yes.|회원 대다수가 찬성표를 던졌습니다.
compact|형|소형의|The *compact* printer fits on any desk.|그 소형 프린터는 어떤 책상에도 놓을 수 있습니다.
handle|동|다루다, 처리하다|Ms. Lee *handles* customer complaints.|이 씨가 고객 불만을 처리합니다.
quarterly|형|분기별의|The *quarterly* report is due on Monday.|분기 보고서는 월요일까지입니다.
deposit|명|보증금, 예금|A *deposit* is required to hold the room.|객실을 확보하려면 보증금이 필요합니다.
preparation|명|준비|The event took months of *preparation*.|그 행사는 몇 달간의 준비가 필요했습니다.
protective|형|보호하는|Workers must wear *protective* gloves.|근로자는 보호 장갑을 착용해야 합니다.
mutual|형|상호의, 공동의|The partnership is based on *mutual* respect.|그 협력 관계는 상호 존중을 바탕으로 합니다.
incredible|형|놀라운, 믿기 힘든|The view from the tower is *incredible*.|탑에서 보는 전망은 놀랍습니다.
contend|동|주장하다; 다투다|Critics *contend* that the plan is too costly.|비판자들은 그 계획이 너무 비싸다고 주장합니다.
luncheon|명|오찬|The *luncheon* will honor local teachers.|그 오찬은 지역 교사들을 기리는 자리입니다.
occasionally|부|가끔|The office is *occasionally* open on Saturdays.|그 사무실은 가끔 토요일에 문을 엽니다.
maritime|형|해양의, 해상의|The town has a small *maritime* museum.|그 마을에는 작은 해양 박물관이 있습니다.
craft|명|공예(품)|The fair features local *crafts*.|그 박람회는 지역 공예품을 선보입니다.
adopt|동|채택하다|The firm *adopted* a flexible work policy.|그 회사는 유연 근무 정책을 채택했습니다.
reference|명|추천서, 참고|List three *references* on your application.|지원서에 추천인 세 명을 적으세요.
peak|명|절정, 성수기|Prices rise during the *peak* season.|성수기에는 가격이 오릅니다.
specific|형|구체적인, 특정한|Please give us *specific* examples.|구체적인 예를 들어 주세요.
investigate|동|조사하다|The airline is *investigating* the lost luggage.|항공사가 분실 수하물을 조사하고 있습니다.
proximity|명|가까움, 근접|The hotel is popular for its *proximity* to the beach.|그 호텔은 해변과 가까워 인기가 있습니다.
strive|동|노력하다, 애쓰다|We *strive* to provide the best service.|저희는 최고의 서비스를 제공하려고 노력합니다.
resist|동|저항하다, 견디다|The coating *resists* scratches.|그 코팅은 긁힘에 강합니다.
margin|명|이윤 폭; 여백|Profit *margins* are small in this industry.|이 업계는 이윤 폭이 작습니다.
agenda|명|안건, 의제|The first item on the *agenda* is the budget.|첫 번째 안건은 예산입니다.
draft|명|초안|Please review the first *draft* of the speech.|연설문 초안을 검토해 주세요.
annual|형|연례의, 매년의|The *annual* conference takes place in Busan.|연례 회의는 부산에서 열립니다.
candid|형|솔직한|We value *candid* feedback from customers.|저희는 고객의 솔직한 의견을 소중히 여깁니다.
numerous|형|수많은|The hotel has won *numerous* awards.|그 호텔은 수많은 상을 받았습니다.
enclose|동|동봉하다|I have *enclosed* a copy of the receipt.|영수증 사본을 동봉했습니다.
costly|형|비용이 많이 드는|A mistake now could be *costly* later.|지금의 실수는 나중에 큰 비용을 초래할 수 있습니다.
decline|동|감소하다; 거절하다|Ticket sales *declined* over the winter.|표 판매가 겨울 동안 감소했습니다.
bulletin|명|게시, 공고|The schedule is posted on the *bulletin* board.|일정은 게시판에 게시되어 있습니다.
activate|동|활성화하다, 작동시키다|Call this number to *activate* your card.|카드를 활성화하려면 이 번호로 전화하세요.
appreciate|동|감사하다; 진가를 알아보다|We *appreciate* your feedback.|귀하의 의견에 감사드립니다.
prevent|동|막다, 예방하다|Regular checks *prevent* costly repairs.|정기 점검은 비싼 수리를 예방합니다.
track|동|추적하다|You can *track* your package online.|온라인으로 소포를 추적할 수 있습니다.
compete|동|경쟁하다|Small shops cannot *compete* with large chains on price.|작은 가게는 가격으로 대형 체인과 경쟁할 수 없습니다.
impact|명|영향|The new road had a big *impact* on trade.|새 도로는 교역에 큰 영향을 주었습니다.
multiple|형|다수의, 여러|The form has *multiple* pages.|그 양식은 여러 페이지로 되어 있습니다.
aptitude|명|적성, 소질|She has an *aptitude* for languages.|그 직원은 언어에 소질이 있습니다.
increasingly|부|점점 더|Online classes are *increasingly* popular.|온라인 수업이 점점 더 인기를 얻고 있습니다.
estimate|명|견적(서), 추정치|The repair shop gave us a free *estimate*.|그 수리점은 무료 견적을 내주었습니다.
injury|명|부상|No *injuries* were reported.|보고된 부상자는 없었습니다.
confident|형|자신 있는, 확신하는|We are *confident* that sales will improve.|우리는 매출이 나아질 것이라고 확신합니다.
blend|동|섞다, 어우러지다|The café *blends* its own coffee.|그 카페는 자체적으로 커피를 블렌딩합니다.
swiftly|부|신속하게|The staff responded *swiftly* to the complaint.|직원들은 불만에 신속하게 대응했습니다.
shelter|명|쉼터, 대피소|Hikers found *shelter* from the rain.|등산객들은 비를 피할 곳을 찾았습니다.
publicity|명|홍보, 언론의 관심|The event received a lot of *publicity*.|그 행사는 언론의 많은 관심을 받았습니다.
terrain|명|지형|The car handles rough *terrain* well.|그 차는 험한 지형도 잘 달립니다.
await|동|기다리다|We are *awaiting* a reply from the client.|우리는 고객의 답변을 기다리고 있습니다.
ensure|동|반드시 ~하게 하다, 보장하다|Please *ensure* that all windows are closed.|모든 창문이 닫혔는지 꼭 확인하세요.
appliance|명|가전제품|Kitchen *appliances* are on sale this week.|주방 가전이 이번 주에 할인 중입니다.
promote|동|승진시키다; 홍보하다|She was *promoted* to regional manager.|그 직원은 지역 매니저로 승진했습니다.
revision|명|수정, 개정|The plan needs a few *revisions*.|그 계획은 몇 가지 수정이 필요합니다.
commission|명|수수료; 위원회|Agents earn a *commission* on each sale.|중개인은 판매할 때마다 수수료를 받습니다.
integral|형|필수적인, 없어서는 안 될|Trust is an *integral* part of teamwork.|신뢰는 팀워크의 필수적인 부분입니다.
rigid|형|엄격한, 융통성 없는|The office has *rigid* rules about breaks.|그 사무실은 휴식에 대한 규칙이 엄격합니다.
breach|명|위반|The delay is a *breach* of contract.|그 지연은 계약 위반입니다.
conference|명|회의, 학회|She will speak at a medical *conference*.|그 의사는 의학 학회에서 발표할 것입니다.
insight|명|통찰(력)|The book offers *insight* into the film industry.|그 책은 영화 산업에 대한 통찰을 제공합니다.
content|명|내용(물)|Check the *contents* of the box carefully.|상자의 내용물을 주의 깊게 확인하세요.
initiate|동|시작하다, 착수하다|The bank *initiated* a review of its policies.|은행은 정책 검토에 착수했습니다.
landmark|명|명소, 랜드마크|The clock tower is a famous *landmark*.|그 시계탑은 유명한 명소입니다.
provision|명|조항; 공급|The contract includes a *provision* for delays.|그 계약에는 지연에 대한 조항이 포함되어 있습니다.
sincerely|부|진심으로|We *sincerely* apologize for the mistake.|실수에 대해 진심으로 사과드립니다.
ban|동|금지하다|The city *banned* trucks from the center.|시는 도심에 트럭 진입을 금지했습니다.
plumber|명|배관공|The *plumber* will arrive before noon.|배관공은 정오 전에 도착할 것입니다.
praise|동|칭찬하다|Critics *praised* the actor's performance.|비평가들은 그 배우의 연기를 칭찬했습니다.
asset|명|자산|His experience is a great *asset* to the team.|그 직원의 경험은 팀에 큰 자산입니다.
flaw|명|결함, 흠|Inspectors found a *flaw* in the design.|검사관들이 설계의 결함을 발견했습니다.
reputable|형|평판이 좋은|Buy only from *reputable* dealers.|평판이 좋은 판매상에게서만 구매하세요.
authority|명|권한; 당국|Only the manager has the *authority* to approve refunds.|매니저만이 환불을 승인할 권한이 있습니다.
outsource|동|외부에 위탁하다|Many firms *outsource* their IT support.|많은 회사가 IT 지원을 외주로 맡깁니다.
credible|형|믿을 만한|The story came from a *credible* source.|그 이야기는 믿을 만한 출처에서 나왔습니다.
suburban|형|교외의|They moved to a *suburban* neighborhood.|그들은 교외 동네로 이사했습니다.
stationery|명|문구류|We ordered new company *stationery*.|우리는 회사용 새 문구류를 주문했습니다.
upcoming|형|다가오는|Tickets for the *upcoming* concert are sold out.|다가오는 콘서트의 표가 매진되었습니다.
separate|형|분리된, 별개의|Please send the two items in *separate* boxes.|두 물건을 별도의 상자에 보내 주세요.
coincide|동|동시에 일어나다, 일치하다|The sale will *coincide* with the holiday.|그 할인 행사는 휴일과 겹칠 것입니다.
cultivate|동|기르다, 재배하다|He *cultivated* strong ties with local farmers.|그 사업가는 지역 농부들과 끈끈한 관계를 쌓았습니다.
pension|명|연금|He receives a *pension* from his old company.|그 사람은 이전 회사에서 연금을 받습니다.
impending|형|곧 닥칠, 임박한|Staff were told about the *impending* move.|직원들은 곧 있을 이전에 대해 들었습니다.
expertise|명|전문 지식|He has *expertise* in digital marketing.|그 직원은 디지털 마케팅에 전문 지식이 있습니다.
realistic|형|현실적인|Set *realistic* goals for your team.|팀을 위한 현실적인 목표를 세우세요.
shareholder|명|주주|The *shareholders* meet once a year.|주주들은 1년에 한 번 모입니다.
specification|명|사양, 명세서|The parts were made to our *specifications*.|그 부품들은 우리 사양에 맞게 제작되었습니다.
commemorate|동|기념하다|A statue was built to *commemorate* the founder.|창립자를 기념하기 위해 동상이 세워졌습니다.
fortunate|형|운 좋은|We were *fortunate* to get tickets.|우리는 운 좋게 표를 구했습니다.
engaging|형|매력적인, 흥미를 끄는|The guide gave an *engaging* talk.|가이드는 흥미로운 이야기를 들려주었습니다.
explore|동|탐구하다, 탐험하다|We are *exploring* new ways to save energy.|우리는 에너지를 절약할 새로운 방법을 모색하고 있습니다.
update|동|갱신하다, 최신 정보로 바꾸다|Please *update* your contact information.|연락처를 최신 정보로 바꿔 주세요.
inexpensive|형|비싸지 않은|The café serves *inexpensive* lunches.|그 카페는 비싸지 않은 점심을 제공합니다.
aisle|명|통로|Cleaning products are in *aisle* seven.|청소용품은 7번 통로에 있습니다.
utmost|형|최대의, 극도의|Safety is of the *utmost* importance.|안전이 가장 중요합니다.
misplace|동|둔 곳을 잊다|I have *misplaced* my access card.|출입 카드를 어디에 두었는지 모르겠습니다.
option|명|선택(권)|There are several payment *options*.|여러 가지 결제 방법이 있습니다.
equipment|명|장비|Return all rental *equipment* by noon.|모든 대여 장비를 정오까지 반납하세요.
concentrate|동|집중하다|The firm will *concentrate* on overseas markets.|그 회사는 해외 시장에 집중할 것입니다.
duplicate|명|사본, 복제품|Keep a *duplicate* of the form.|양식의 사본을 보관하세요.
satisfy|동|만족시키다, 충족시키다|The new menu should *satisfy* everyone.|새 메뉴는 모두를 만족시킬 것입니다.
landlord|명|집주인, 임대인|The *landlord* agreed to fix the heater.|집주인은 난방기를 고쳐 주기로 했습니다.
refreshments|명|다과|Light *refreshments* will be served.|간단한 다과가 제공됩니다.
fraction|명|일부, 소량|The copy costs a *fraction* of the original.|복제품은 원본 가격의 일부에 불과합니다.
document|명|서류, 문서|Sign the last page of the *document*.|서류의 마지막 페이지에 서명하세요.
utensil|명|(주방) 기구, 도구|Kitchen *utensils* are on the top shelf.|주방 기구는 맨 위 선반에 있습니다.
rate|명|요금; 비율|The hotel offers special weekend *rates*.|그 호텔은 주말 특별 요금을 제공합니다.
sensitive|형|민감한|The file contains *sensitive* information.|그 파일에는 민감한 정보가 들어 있습니다.
prosperity|명|번영|The new port brought *prosperity* to the region.|새 항구는 그 지역에 번영을 가져왔습니다.
appoint|동|임명하다|Ms. Diaz was *appointed* head of research.|디아즈 씨가 연구 책임자로 임명되었습니다.
evident|형|분명한|It is *evident* that customers like the change.|고객들이 그 변화를 좋아하는 것이 분명합니다.
install|동|설치하다|A technician will *install* the new software.|기술자가 새 소프트웨어를 설치할 것입니다.
unlimited|형|무제한의|The plan includes *unlimited* calls.|그 요금제에는 무제한 통화가 포함됩니다.
timeline|명|일정, 시간표|The *timeline* for the project is tight.|그 프로젝트의 일정은 빡빡합니다.
employ|동|고용하다; 사용하다|The hotel *employs* over 300 people.|그 호텔은 300명 넘게 고용하고 있습니다.
optimize|동|최적화하다|We *optimized* the website for mobile phones.|우리는 웹사이트를 휴대폰에 최적화했습니다.
purpose|명|목적|The *purpose* of the visit is to inspect the site.|방문 목적은 현장을 점검하는 것입니다.
talented|형|재능 있는|The company hires *talented* designers.|그 회사는 재능 있는 디자이너를 고용합니다.
submit|동|제출하다|Please *submit* your report by noon.|정오까지 보고서를 제출하세요.
sophisticated|형|정교한, 세련된|The lab uses *sophisticated* equipment.|그 연구실은 정교한 장비를 사용합니다.
tremendous|형|엄청난|The show was a *tremendous* success.|그 공연은 엄청난 성공이었습니다.
ideal|형|이상적인|The hall is *ideal* for small weddings.|그 홀은 소규모 결혼식에 이상적입니다.
inform|동|알리다|Please *inform* us of any allergies.|알레르기가 있으면 알려 주세요.
usher|명|(극장의) 안내원|An *usher* showed us to our seats.|안내원이 우리를 자리로 안내했습니다.
benefit|명|혜택, 이득|Health insurance is one of the *benefits*.|건강 보험은 복리후생 중 하나입니다.
practical|형|실용적인, 현실적인|The course teaches *practical* skills.|그 과정은 실용적인 기술을 가르칩니다.
distinguish|동|구별하다|It is hard to *distinguish* the copy from the original.|사본과 원본을 구별하기 어렵습니다.
corporate|형|기업의, 회사의|The *corporate* office is in Seoul.|본사 사무실은 서울에 있습니다.
capital|명|자본; 수도|They raised enough *capital* to open a second shop.|그들은 두 번째 가게를 열 충분한 자본을 마련했습니다.
restructure|동|구조 조정하다|The bank plans to *restructure* its loans department.|그 은행은 대출 부서를 구조 조정할 계획입니다.
trademark|명|상표|The logo is a registered *trademark*.|그 로고는 등록 상표입니다.
entitle|동|자격을 주다|Members are *entitled* to a ten percent discount.|회원은 10퍼센트 할인을 받을 자격이 있습니다.
surcharge|명|추가 요금|There is a *surcharge* for weekend delivery.|주말 배송에는 추가 요금이 있습니다.
establish|동|설립하다, 확립하다|The bank was *established* in 1920.|그 은행은 1920년에 설립되었습니다.
sector|명|부문, 분야|Jobs in the service *sector* are increasing.|서비스 부문의 일자리가 늘고 있습니다.
valuables|명|귀중품|Keep your *valuables* in the hotel safe.|귀중품은 호텔 금고에 보관하세요.
irrelevant|형|무관한|Remove any *irrelevant* details from the report.|보고서에서 무관한 세부 내용은 빼세요.
conclude|동|결론짓다, 끝나다|The conference *concluded* with a dinner.|그 회의는 만찬으로 끝났습니다.
donate|동|기부하다|The bakery *donates* bread to shelters.|그 제과점은 보호소에 빵을 기부합니다.
security|명|보안|*Security* checks bags at the entrance.|보안 직원이 입구에서 가방을 검사합니다.
headquarters|명|본사, 본부|The company moved its *headquarters* to Dublin.|그 회사는 본사를 더블린으로 옮겼습니다.
regulation|명|규정, 규제|The new *regulations* take effect in July.|새 규정은 7월에 시행됩니다.
lenient|형|관대한|The school has a *lenient* late policy.|그 학교는 지각 규정이 관대합니다.
medication|명|약물|Do not drive after taking this *medication*.|이 약을 복용한 뒤에는 운전하지 마세요.
layoff|명|정리 해고|The merger led to *layoffs*.|그 합병은 정리 해고로 이어졌습니다.
forecast|명|예측, 예보|The weather *forecast* calls for snow.|일기 예보에서는 눈이 온다고 합니다.
temporary|형|일시적인, 임시의|This is only a *temporary* solution.|이것은 임시 해결책일 뿐입니다.
massive|형|거대한, 대규모의|The sale drew *massive* crowds.|그 할인 행사는 엄청난 인파를 끌었습니다.
affair|명|일, 문제; 행사|The director handles all legal *affairs*.|그 이사가 모든 법률 업무를 처리합니다.
alliance|명|제휴, 동맹|The two airlines formed an *alliance*.|두 항공사는 제휴를 맺었습니다.
deal|명|거래, 합의|The two firms closed the *deal* on Friday.|두 회사는 금요일에 거래를 마무리했습니다.
offend|동|불쾌하게 하다|The joke *offended* some listeners.|그 농담은 일부 청취자를 불쾌하게 했습니다.
compulsory|형|의무적인|Insurance is *compulsory* for all drivers.|보험은 모든 운전자에게 의무입니다.
contribute|동|기여하다, 기부하다|Everyone *contributed* to the success of the event.|모두가 행사의 성공에 기여했습니다.
manual|명|설명서|The *manual* explains how to clean the filter.|설명서에는 필터 청소법이 나와 있습니다.
manage|동|관리하다; 간신히 해내다|She *manages* a team of twenty.|그 직원은 20명의 팀을 관리합니다.
spectator|명|관중|*Spectators* filled the stadium.|관중들이 경기장을 메웠습니다.
session|명|(특정 활동의) 시간, 회의|The training *session* lasts two hours.|교육은 두 시간 동안 진행됩니다.
independent|형|독립적인|An *independent* expert checked the results.|독립적인 전문가가 결과를 확인했습니다.
delinquent|형|체납된, 연체된|*Delinquent* accounts will be closed.|연체된 계좌는 해지될 것입니다.
derive|동|~에서 얻다, 유래하다|The oil is *derived* from olives.|그 기름은 올리브에서 얻습니다.
eliminate|동|제거하다, 없애다|The new process *eliminates* waste.|새 공정은 낭비를 없앱니다.
emergency|명|비상사태|Use this door only in an *emergency*.|이 문은 비상시에만 사용하세요.
storage|명|저장, 보관|We need more *storage* space.|우리는 보관 공간이 더 필요합니다.
drawback|명|단점, 결점|The only *drawback* is the high price.|유일한 단점은 높은 가격입니다.
abstract|형|추상적인|The gallery specializes in *abstract* paintings.|그 미술관은 추상화를 전문으로 합니다.
candidate|명|지원자, 후보자|The ideal *candidate* has sales experience.|이상적인 지원자는 영업 경력이 있는 사람입니다.
detect|동|감지하다, 발견하다|The sensor *detects* movement.|그 센서는 움직임을 감지합니다.
orchard|명|과수원|Visitors can pick fruit at the *orchard*.|방문객들은 과수원에서 과일을 딸 수 있습니다.
devise|동|고안하다|They *devised* a plan to cut costs.|그들은 비용 절감 계획을 고안했습니다.
tuition|명|수업료|*Tuition* must be paid before classes begin.|수업료는 개강 전에 내야 합니다.
conventional|형|전통적인, 기존의|It uses half the power of a *conventional* oven.|이것은 기존 오븐의 절반의 전력을 사용합니다.
voluntary|형|자발적인|Participation is *voluntary*.|참여는 자발적입니다.
depict|동|묘사하다|The painting *depicts* a busy harbor.|그 그림은 분주한 항구를 묘사합니다.
fund|명|자금, 기금|The school raised *funds* for a new library.|그 학교는 새 도서관을 위한 자금을 모았습니다.
appeal|동|관심을 끌다; 호소하다|The design *appeals* to younger buyers.|그 디자인은 젊은 구매자들의 관심을 끕니다.
attain|동|달성하다, 이르다|He *attained* the rank of senior partner.|그 변호사는 선임 파트너 직위에 올랐습니다.
arrange|동|준비하다, 배열하다|The assistant *arranged* a car for the visitors.|비서가 방문객을 위해 차를 준비했습니다.
momentum|명|탄력, 기세|The campaign is gaining *momentum*.|그 캠페인은 탄력을 받고 있습니다.
strengthen|동|강화하다|The deal will *strengthen* ties between the firms.|그 거래는 두 회사의 관계를 강화할 것입니다.
depot|명|창고, 차고|Buses return to the *depot* at midnight.|버스들은 자정에 차고로 돌아갑니다.
indispensable|형|없어서는 안 될|Computers are *indispensable* in modern offices.|컴퓨터는 현대 사무실에 없어서는 안 됩니다.
invitation|명|초대(장)|Please reply to the *invitation* by Friday.|금요일까지 초대에 답해 주세요.
obligation|명|의무|You are under no *obligation* to buy.|구매하실 의무는 없습니다.
pedestrian|명|보행자|The bridge is for *pedestrians* only.|그 다리는 보행자 전용입니다.
absence|명|부재, 결석|Mr. Park will lead the team in my *absence*.|제가 없는 동안 박 씨가 팀을 이끌 것입니다.
guideline|명|지침|Follow the *guidelines* on page four.|4페이지의 지침을 따르세요.
formal|형|공식적인, 격식을 차린|A *formal* announcement will be made soon.|곧 공식 발표가 있을 것입니다.
sequence|명|순서, 연속|Follow the steps in the correct *sequence*.|올바른 순서로 단계를 따르세요.
coordinate|동|조정하다, 조직화하다|He *coordinates* events for the city.|그 직원은 시의 행사를 조율합니다.
monetary|형|금전적인, 통화의|The prize has no *monetary* value.|그 상은 금전적 가치가 없습니다.
overcome|동|극복하다|The team *overcame* many difficulties.|그 팀은 많은 어려움을 극복했습니다.
prompt|형|신속한, 즉각적인|Thank you for your *prompt* reply.|신속한 답변에 감사드립니다.
impress|동|깊은 인상을 주다|Her portfolio *impressed* the interviewers.|그 지원자의 포트폴리오는 면접관들에게 깊은 인상을 주었습니다.
remodel|동|개조하다|They *remodeled* the kitchen last year.|그들은 작년에 부엌을 개조했습니다.
souvenir|명|기념품|The gift shop sells *souvenirs*.|그 선물 가게는 기념품을 팝니다.
vital|형|매우 중요한, 필수적인|Exports are *vital* to the economy.|수출은 경제에 매우 중요합니다.
cite|동|언급하다, 인용하다|The report *cites* rising costs as the main problem.|그 보고서는 비용 상승을 주요 문제로 언급합니다.
diploma|명|졸업장, 수료증|A high school *diploma* is required.|고등학교 졸업장이 필요합니다.
competent|형|유능한|We need a *competent* assistant.|우리는 유능한 비서가 필요합니다.
duty|명|의무, 직무; 관세|His *duties* include answering calls.|그 직원의 직무에는 전화 응대가 포함됩니다.
entrance|명|입구; 입장|Meet us at the main *entrance*.|정문 입구에서 만나요.
obstacle|명|장애(물)|Lack of funding is the main *obstacle*.|자금 부족이 주된 장애물입니다.
availability|명|이용 가능성, 시간이 되는지 여부|Please let us know your *availability* next week.|다음 주에 시간이 언제 되는지 알려 주세요.
experiment|명|실험|The results of the *experiment* were surprising.|실험 결과는 놀라웠습니다.
excerpt|명|발췌(문)|The magazine printed an *excerpt* from the novel.|그 잡지는 소설의 발췌문을 실었습니다.
panel|명|패널, 위원단|A *panel* of experts chose the winner.|전문가 위원단이 수상자를 선정했습니다.
freight|명|화물 (운송)|The *freight* train was delayed by snow.|화물 열차가 눈 때문에 지연되었습니다.
escalate|동|증가하다, 확대되다|Fuel costs continue to *escalate*.|연료비가 계속 증가하고 있습니다.
refund|명|환불|You may request a full *refund* within 14 days.|14일 이내에 전액 환불을 요청할 수 있습니다.
analyze|동|분석하다|The software *analyzes* customer data.|그 소프트웨어는 고객 데이터를 분석합니다.
productive|형|생산적인|It was a short but *productive* meeting.|짧지만 생산적인 회의였습니다.
congratulate|동|축하하다|We *congratulate* you on your promotion.|승진을 축하드립니다.
preside|동|(회의를) 주재하다|The chairperson will *preside* over the meeting.|의장이 회의를 주재할 것입니다.
tender|명|입찰(서)|The council invited *tenders* for the project.|의회는 그 사업의 입찰을 공고했습니다.
income|명|소득, 수입|Rent is her main source of *income*.|임대료가 그 사람의 주된 소득원입니다.
resident|명|거주자, 주민|*Residents* may use the pool for free.|주민은 수영장을 무료로 이용할 수 있습니다.
reward|명|보상|The *reward* program is free to join.|보상 프로그램은 무료로 가입할 수 있습니다.
dealership|명|(자동차) 대리점|He bought the van at a local *dealership*.|그 사람은 지역 대리점에서 승합차를 샀습니다.
tariff|명|관세|The new *tariff* applies to imported steel.|새 관세는 수입 철강에 적용됩니다.
proceed|동|진행하다, 나아가다|Please *proceed* to gate twelve.|12번 게이트로 가 주세요.
fabric|명|직물, 천|The sofa is covered in a soft *fabric*.|그 소파는 부드러운 천으로 덮여 있습니다.
sponsor|동|후원하다|A local bank *sponsored* the race.|지역 은행이 그 경주를 후원했습니다.
aggressive|형|공격적인, 적극적인|The brand launched an *aggressive* advertising campaign.|그 브랜드는 공격적인 광고 캠페인을 시작했습니다.
mentor|명|조언자, 멘토|Each new hire is paired with a *mentor*.|신입 사원마다 멘토가 한 명씩 배정됩니다.
specify|동|구체적으로 명시하다|Please *specify* the size when ordering.|주문할 때 크기를 명시해 주세요.
represent|동|대표하다, 나타내다|She *represented* the firm at the conference.|그 직원은 학회에서 회사를 대표했습니다.
workplace|명|직장, 일터|We want a safer *workplace*.|우리는 더 안전한 일터를 원합니다.
withhold|동|주지 않다, 보류하다|The bank may *withhold* payment.|은행은 지급을 보류할 수 있습니다.
framework|명|틀, 체계|The agreement provides a *framework* for future trade.|그 협정은 향후 무역의 틀을 제공합니다.
method|명|방법|Choose a payment *method* below.|아래에서 결제 방법을 선택하세요.
fasten|동|매다, 고정하다|Please *fasten* your seat belts.|안전벨트를 매 주세요.
classified|형|기밀의; 분류된|He placed a *classified* ad to sell his car.|그 사람은 차를 팔려고 항목별 광고를 냈습니다.
cooperation|명|협조, 협력|Thank you for your *cooperation*.|협조해 주셔서 감사합니다.
scale|명|규모; 저울|The factory produces toys on a large *scale*.|그 공장은 장난감을 대규모로 생산합니다.
projection|명|예상, 추정|Sales *projections* for next year are strong.|내년 매출 전망은 좋습니다.
financial|형|재정의, 금융의|She works as a *financial* adviser.|그 사람은 재정 고문으로 일합니다.
introduce|동|소개하다, 도입하다|The airline *introduced* a new boarding system.|그 항공사는 새 탑승 시스템을 도입했습니다.
reinforce|동|강화하다, 보강하다|The walls were *reinforced* with steel.|벽은 강철로 보강되었습니다.
downsize|동|(인원·규모를) 줄이다|The company had to *downsize* last year.|그 회사는 작년에 인원을 줄여야 했습니다.
provide|동|제공하다|Lunch will be *provided*.|점심이 제공될 것입니다.
congested|형|혼잡한|The highway is *congested* during rush hour.|고속도로는 출퇴근 시간에 혼잡합니다.
vary|동|다르다, 다양하다|Prices *vary* by season.|가격은 계절에 따라 다릅니다.
deserve|동|~을 받을 만하다|The staff *deserve* our thanks.|직원들은 우리의 감사를 받을 만합니다.
prescription|명|처방전|Take this *prescription* to the pharmacy.|이 처방전을 약국에 가져가세요.
involve|동|포함하다, 수반하다|The position *involves* some weekend work.|그 직책은 주말 근무가 일부 포함됩니다.
overtime|명|초과 근무|The staff worked *overtime* to finish the order.|직원들은 주문을 끝내려고 초과 근무를 했습니다.
discard|동|버리다|*Discard* any food past its expiration date.|유통 기한이 지난 음식은 버리세요.
dependable|형|믿을 수 있는|We need a *dependable* delivery service.|우리는 믿을 수 있는 배송 서비스가 필요합니다.
commit|동|전념하다, 약속하다|We are *committed* to protecting your privacy.|저희는 고객의 개인 정보 보호에 전념하고 있습니다.
environment|명|환경|We aim to provide a safe work *environment*.|우리는 안전한 업무 환경을 제공하고자 합니다.
flourish|동|번창하다|Small businesses are *flourishing* downtown.|시내의 소규모 사업체들이 번창하고 있습니다.
reduction|명|감소, 인하|The firm announced a price *reduction*.|그 회사는 가격 인하를 발표했습니다.
segment|명|부분, 구획|Teenagers are a growing *segment* of the market.|십 대는 시장에서 성장하는 층입니다.
questionnaire|명|설문지|Please fill out the short *questionnaire*.|짧은 설문지를 작성해 주세요.
conflict|명|갈등, (일정의) 겹침|I have a scheduling *conflict* on Tuesday.|화요일에 일정이 겹칩니다.
empower|동|권한을 주다|Good managers *empower* their staff.|좋은 관리자는 직원들에게 권한을 줍니다.
merchant|명|상인|Local *merchants* support the street fair.|지역 상인들은 그 거리 축제를 지원합니다.
spokesperson|명|대변인|A *spokesperson* for the airline apologized.|항공사 대변인이 사과했습니다.
register|동|등록하다|You must *register* before the first class.|첫 수업 전에 등록해야 합니다.
contaminate|동|오염시키다|The water was *contaminated* with oil.|그 물은 기름으로 오염되었습니다.
concurrently|부|동시에|The two exhibitions will run *concurrently*.|두 전시회는 동시에 진행될 것입니다.
mission|명|임무, 사명|Our *mission* is to make travel easy.|우리의 사명은 여행을 쉽게 만드는 것입니다.
unavailable|형|이용할 수 없는, 만날 수 없는|The manager is *unavailable* until Monday.|매니저는 월요일까지 만날 수 없습니다.
vigorous|형|활발한, 격렬한|Avoid *vigorous* exercise after the treatment.|치료 후에는 격렬한 운동을 피하세요.
boundary|명|경계(선)|The river marks the *boundary* of the park.|그 강은 공원의 경계를 이룹니다.
sacrifice|동|희생하다|We cut costs without *sacrificing* quality.|우리는 품질을 희생하지 않고 비용을 줄였습니다.
emission|명|배출(물)|The new engine produces fewer *emissions*.|새 엔진은 배출물이 더 적습니다.
furnished|형|가구가 비치된|The apartment is fully *furnished*.|그 아파트는 가구가 완비되어 있습니다.
guarantee|동|보장하다|We *guarantee* delivery within two days.|저희는 이틀 이내 배송을 보장합니다.
profile|명|인물 소개, 프로필|The magazine ran a *profile* of the chef.|그 잡지는 셰프의 인물 소개 기사를 실었습니다.
resilient|형|회복력 있는, 탄력 있는|The local economy has proved *resilient*.|지역 경제는 회복력이 있음을 보여 주었습니다.
volume|명|양, 용량; 음량|The *volume* of mail increases in December.|12월에는 우편물의 양이 늘어납니다.
measure|명|조치; 측정|New security *measures* are in place.|새로운 보안 조치가 시행 중입니다.
release|동|출시하다, 발표하다|The band will *release* an album in May.|그 밴드는 5월에 앨범을 낼 것입니다.
competitive|형|경쟁력 있는|The company offers *competitive* salaries.|그 회사는 경쟁력 있는 급여를 제공합니다.
replace|동|교체하다, 대신하다|We will *replace* the broken part for free.|고장 난 부품은 무료로 교체해 드립니다.
insurance|명|보험|Travel *insurance* is recommended.|여행 보험을 권장합니다.
appetizer|명|전채 요리|The dinner includes an *appetizer* and dessert.|저녁 식사에는 전채 요리와 디저트가 포함됩니다.
attend|동|참석하다|All managers must *attend* the briefing.|모든 매니저는 브리핑에 참석해야 합니다.
constant|형|끊임없는, 지속적인|The machine requires *constant* attention.|그 기계는 지속적인 관심이 필요합니다.
publish|동|출판하다, 발표하다|The results will be *published* online.|결과는 온라인에 발표될 것입니다.
exceptional|형|뛰어난, 예외적인|The hotel provides *exceptional* service.|그 호텔은 뛰어난 서비스를 제공합니다.
safeguard|동|보호하다|The software *safeguards* your personal data.|그 소프트웨어는 개인 데이터를 보호합니다.
range|명|범위, 다양성|The store sells a wide *range* of shoes.|그 매장은 다양한 신발을 판매합니다.
interval|명|간격|Trains run at ten-minute *intervals*.|열차는 10분 간격으로 운행됩니다.
commodity|명|상품, 원자재|Coffee is a valuable *commodity*.|커피는 귀중한 상품입니다.
tourism|명|관광(업)|The festival helps local *tourism*.|그 축제는 지역 관광에 도움이 됩니다.
willing|형|기꺼이 ~하는|Are you *willing* to work weekends?|주말에 근무할 의향이 있으신가요?
virtually|부|사실상, 거의|The hall was *virtually* empty.|홀은 사실상 비어 있었습니다.
function|명|기능; 행사|The watch has a timer *function*.|그 시계에는 타이머 기능이 있습니다.
qualification|명|자격, 자질|The job requires special *qualifications*.|그 일자리는 특별한 자격을 요구합니다.
net|형|순(純)의|The *net* profit was higher than expected.|순이익은 예상보다 높았습니다.
quantity|명|수량, 양|Enter the *quantity* you wish to order.|주문할 수량을 입력하세요.
eager|형|열심인, 간절히 바라는|The interns are *eager* to learn.|인턴들은 배우려는 열의가 있습니다.
sufficient|형|충분한|Allow *sufficient* time to reach the airport.|공항에 가는 시간을 충분히 잡으세요.
expense|명|비용, 경비|Keep receipts for all travel *expenses*.|모든 출장 경비의 영수증을 보관하세요.
significant|형|상당한, 중요한|There was a *significant* increase in visitors.|방문객이 상당히 증가했습니다.
capacity|명|수용력, 용량; 역할|The stadium was filled to *capacity*.|경기장은 만원이었습니다.
duration|명|지속 기간|The *duration* of the course is six weeks.|그 과정의 기간은 6주입니다.
challenging|형|어려운, 도전적인|The project was *challenging* but rewarding.|그 프로젝트는 어려웠지만 보람 있었습니다.
simplify|동|단순화하다|We *simplified* the registration form.|우리는 등록 양식을 단순화했습니다.
traditional|형|전통적인|The band plays *traditional* music.|그 밴드는 전통 음악을 연주합니다.
structure|명|구조(물)|The *structure* of the company has changed.|그 회사의 구조가 바뀌었습니다.
intricate|형|복잡한, 정교한|The rug has an *intricate* pattern.|그 양탄자에는 정교한 무늬가 있습니다.
transparent|형|투명한|The fee structure is simple and *transparent*.|요금 체계는 단순하고 투명합니다.
management|명|경영(진), 관리|*Management* has approved the plan.|경영진이 그 계획을 승인했습니다.
gradually|부|점차, 서서히|The economy is *gradually* improving.|경제가 서서히 좋아지고 있습니다.
maximize|동|극대화하다|The new layout *maximizes* storage space.|새 배치는 수납공간을 극대화합니다.
confirm|동|확인하다, 확정하다|Please *confirm* your reservation by phone.|전화로 예약을 확인해 주세요.
consume|동|소비하다|The new model *consumes* less electricity.|새 모델은 전기를 덜 소비합니다.
executive|명|임원, 경영진|Senior *executives* met with investors.|고위 임원들이 투자자들을 만났습니다.
complex|형|복잡한|The tax rules are quite *complex*.|세금 규정은 상당히 복잡합니다.
remain|동|남다, ~한 상태로 있다|The store will *remain* open during the repairs.|보수 기간에도 가게는 계속 문을 엽니다.
grant|명|보조금|The lab received a *grant* for its research.|그 연구소는 연구 보조금을 받았습니다.
influential|형|영향력 있는|She is an *influential* voice in fashion.|그 디자이너는 패션계에서 영향력 있는 인물입니다.
heighten|동|높이다, 고조시키다|The ads *heightened* public interest.|그 광고는 대중의 관심을 높였습니다.
harsh|형|가혹한, 혹독한|The paint can withstand *harsh* weather.|그 페인트는 혹독한 날씨를 견딜 수 있습니다.
substitute|명|대체물, 대신하는 사람|Honey can be used as a *substitute* for sugar.|꿀은 설탕의 대체물로 쓸 수 있습니다.
visible|형|눈에 보이는|The sign is *visible* from the road.|그 표지판은 도로에서 보입니다.
scarce|형|부족한, 드문|Parking is *scarce* in the city center.|도심에는 주차 공간이 부족합니다.
conspicuous|형|눈에 잘 띄는|Place the sign in a *conspicuous* location.|표지판을 눈에 잘 띄는 곳에 두세요.
primary|형|주된, 주요한|Our *primary* goal is customer satisfaction.|우리의 주된 목표는 고객 만족입니다.
export|동|수출하다|The company *exports* furniture to Canada.|그 회사는 캐나다로 가구를 수출합니다.
gratuity|명|팁, 봉사료|A 15 percent *gratuity* is added to the bill.|계산서에 15퍼센트의 봉사료가 추가됩니다.
facility|명|시설|The *facility* opens at six every morning.|그 시설은 매일 아침 6시에 엽니다.
assign|동|배정하다, 맡기다|Each intern is *assigned* a mentor.|각 인턴에게 멘토가 배정됩니다.
adapt|동|적응하다, 맞추다|New employees *adapted* quickly to the workplace.|신입 직원들은 직장에 빠르게 적응했습니다.
venture|명|(모험적) 사업|Their new *venture* is an online bakery.|그들의 새 사업은 온라인 제과점입니다.
observe|동|관찰하다; 준수하다|Please *observe* the speed limit.|제한 속도를 준수해 주세요.
signature|명|서명|The form requires your *signature*.|그 양식에는 서명이 필요합니다.
impartial|형|공정한, 치우치지 않은|Judges must be *impartial*.|심사위원은 공정해야 합니다.
proportion|명|비율|A large *proportion* of the budget goes to rent.|예산의 큰 비율이 임대료로 나갑니다.
intend|동|~할 작정이다, 의도하다|We *intend* to hire more staff.|우리는 직원을 더 채용할 작정입니다.
particular|형|특정한, 특별한|Is there a *particular* color you prefer?|특별히 선호하는 색이 있으신가요?
notice|명|통지, 공고|Prices may change without *notice*.|가격은 예고 없이 바뀔 수 있습니다.
stock|명|재고; 주식|That size is out of *stock*.|그 사이즈는 재고가 없습니다.
hygiene|명|위생|Kitchen staff must follow *hygiene* rules.|주방 직원은 위생 수칙을 따라야 합니다.
disposable|형|일회용의|The café stopped using *disposable* cups.|그 카페는 일회용 컵 사용을 중단했습니다.
staffing|명|직원 채용, 인력 배치|The hospital has a *staffing* problem.|그 병원은 인력 문제가 있습니다.
consistently|부|일관되게, 한결같이|The restaurant *consistently* earns high ratings.|그 식당은 한결같이 높은 평가를 받습니다.
inherent|형|내재된, 고유의|There are risks *inherent* in any investment.|모든 투자에는 내재된 위험이 있습니다.
portray|동|묘사하다, 그리다|The film *portrays* life in a small town.|그 영화는 작은 마을의 삶을 그립니다.
fleet|명|(한 회사의) 전 차량, 선단|The company replaced its *fleet* of trucks.|그 회사는 보유 트럭을 모두 교체했습니다.
informative|형|유익한, 정보를 주는|The seminar was very *informative*.|그 세미나는 매우 유익했습니다.
engage|동|참여하다, 관여하다|The firm is *engaged* in international trade.|그 회사는 국제 무역에 종사합니다.
gather|동|모으다, 모이다|Please *gather* in the lobby at nine.|9시에 로비에 모여 주세요.
crew|명|작업반, 승무원|The road *crew* works at night.|도로 작업반은 밤에 일합니다.
portion|명|부분, 1인분|A *portion* of the profits goes to charity.|이익의 일부는 자선 단체에 갑니다.
franchise|명|가맹점, 체인점 영업권|He owns a coffee *franchise* in Incheon.|그 사람은 인천에 커피 가맹점을 가지고 있습니다.
mechanic|명|정비사|The *mechanic* replaced the brakes.|정비사가 브레이크를 교체했습니다.
advancement|명|승진; 발전|The job offers opportunities for *advancement*.|그 일자리는 승진 기회를 제공합니다.
elevate|동|높이다, 승진시키다|The award *elevated* the brand's status.|그 상은 브랜드의 위상을 높였습니다.
interpret|동|해석하다, 통역하다|It is difficult to *interpret* these results.|이 결과를 해석하기는 어렵습니다.
technique|명|기법, 기술|The workshop covers painting *techniques*.|그 워크숍은 회화 기법을 다룹니다.
vibrant|형|활기찬; 선명한|The city has a *vibrant* music scene.|그 도시에는 활기찬 음악계가 있습니다.
process|명|과정, 절차|The hiring *process* takes about a month.|채용 과정은 한 달 정도 걸립니다.
constructive|형|건설적인|Thank you for your *constructive* comments.|건설적인 의견에 감사드립니다.
necessary|형|필요한|Make the *necessary* changes and resend the file.|필요한 수정을 한 뒤 파일을 다시 보내세요.
operate|동|운영하다, 작동하다|The company *operates* six hotels.|그 회사는 호텔 6곳을 운영합니다.
valid|형|유효한|The coupon is *valid* until June.|그 쿠폰은 6월까지 유효합니다.
regretfully|부|유감스럽게도|*Regretfully*, we must decline your offer.|유감스럽게도 귀하의 제안을 거절해야 합니다.
concern|명|우려, 관심사|Safety is our main *concern*.|안전이 우리의 주요 관심사입니다.
persuade|동|설득하다|He *persuaded* the owner to lower the rent.|그 세입자는 주인을 설득해 집세를 낮췄습니다.
fiscal|형|회계의, 재정의|The *fiscal* year ends in June.|회계 연도는 6월에 끝납니다.
spontaneous|형|즉흥적인, 자발적인|The audience broke into *spontaneous* applause.|관객들은 자연스럽게 박수를 터뜨렸습니다.
recover|동|회복하다|Sales have *recovered* since the spring.|봄 이후로 매출이 회복되었습니다.
heritage|명|유산|The old town is a world *heritage* site.|그 구시가지는 세계 유산입니다.
division|명|부서, 부문|He works in the research *division*.|그 직원은 연구 부문에서 일합니다.
debate|명|토론, 논쟁|The proposal led to a long *debate*.|그 제안은 긴 토론으로 이어졌습니다.
mainly|부|주로|The guests are *mainly* business travelers.|투숙객은 주로 출장객입니다.
recreational|형|오락의, 여가의|The park offers *recreational* activities.|그 공원은 여가 활동을 제공합니다.
manuscript|명|원고|The author sent the *manuscript* to the publisher.|작가는 출판사에 원고를 보냈습니다.
discontinue|동|(생산을) 중단하다|This model has been *discontinued*.|이 모델은 단종되었습니다.
promising|형|유망한|He is a *promising* young designer.|그 사람은 유망한 젊은 디자이너입니다.
connection|명|연결, 관련; 연결편|I missed my *connection* in Dubai.|저는 두바이에서 연결편을 놓쳤습니다.
delivery|명|배달, 배송|*Delivery* takes two to three days.|배송은 2~3일 걸립니다.
precede|동|앞서다, 선행하다|A short speech will *precede* the dinner.|만찬에 앞서 짧은 연설이 있을 것입니다.
reveal|동|드러내다, 밝히다|The study *revealed* a surprising trend.|그 연구는 놀라운 추세를 밝혔습니다.
founder|명|창립자|The *founder* retired after forty years.|창립자는 40년 만에 은퇴했습니다.
legislation|명|법률, 입법|New *legislation* protects online shoppers.|새 법률은 온라인 쇼핑객을 보호합니다.
salary|명|급여, 봉급|The *salary* depends on experience.|급여는 경력에 따라 다릅니다.
disregard|동|무시하다|Please *disregard* the previous e-mail.|이전 이메일은 무시해 주세요.
outlet|명|직판점, 할인점; 콘센트|The brand has an *outlet* near the airport.|그 브랜드는 공항 근처에 할인점이 있습니다.
exotic|형|이국적인|The garden is full of *exotic* plants.|그 정원은 이국적인 식물로 가득합니다.
ordinary|형|보통의, 평범한|It looks like an *ordinary* pen.|그것은 평범한 펜처럼 보입니다.
condition|명|상태; 조건|The car is in excellent *condition*.|그 차는 상태가 아주 좋습니다.
premium|명|보험료; 할증금|Insurance *premiums* went up this year.|올해 보험료가 올랐습니다.
selection|명|선택, 선정품|The shop has a wide *selection* of wines.|그 가게에는 다양한 와인이 있습니다.
tendency|명|경향|Prices have a *tendency* to rise in summer.|여름에는 가격이 오르는 경향이 있습니다.
literature|명|(홍보·안내용) 인쇄물; 문학|We mailed *literature* about the new product.|우리는 신제품에 관한 안내물을 우편으로 보냈습니다.
valuable|형|귀중한, 소중한|She is a *valuable* member of the team.|그 직원은 팀의 소중한 일원입니다.
overview|명|개요|The first chapter gives an *overview* of the market.|첫 장은 시장의 개요를 설명합니다.
entire|형|전체의|The *entire* staff attended the party.|전 직원이 파티에 참석했습니다.
recent|형|최근의|*Recent* changes are listed below.|최근 변경 사항은 아래에 나와 있습니다.
requirement|명|요건, 필요조건|Applicants must meet all the *requirements*.|지원자는 모든 요건을 충족해야 합니다.
neutral|형|중립적인|The meeting took place in a *neutral* location.|그 회의는 중립적인 장소에서 열렸습니다.
unauthorized|형|승인되지 않은|*Unauthorized* vehicles will be towed.|승인되지 않은 차량은 견인됩니다.
reverse|동|뒤집다, 되돌리다|The court *reversed* its earlier decision.|법원은 이전 결정을 뒤집었습니다.
proprietor|명|소유주, 주인|The *proprietor* greeted every customer.|주인이 모든 손님을 맞이했습니다.
necessity|명|필수품, 필요성|Internet access is a *necessity* for most jobs.|인터넷은 대부분의 직업에 필수입니다.
extinguish|동|(불을) 끄다|Firefighters quickly *extinguished* the fire.|소방관들이 신속히 불을 껐습니다.
counterpart|명|상대방, 대응하는 사람|She called her *counterpart* in the Paris office.|그 직원은 파리 사무소의 담당자에게 전화했습니다.
mortgage|명|주택 담보 대출|They paid off their *mortgage* early.|그들은 주택 담보 대출을 일찍 갚았습니다.
term|명|조건; 기간; 용어|Read the *terms* of the agreement.|계약 조건을 읽으세요.
emphasize|동|강조하다|The trainer *emphasized* the importance of safety.|강사는 안전의 중요성을 강조했습니다.
insulation|명|단열(재), 절연|Good *insulation* lowers heating bills.|좋은 단열은 난방비를 낮춥니다.
handy|형|유용한, 편리한|This small knife is *handy* for camping.|이 작은 칼은 캠핑에 유용합니다.
inclement|형|(날씨가) 궂은|The picnic was canceled due to *inclement* weather.|궂은 날씨로 야유회가 취소되었습니다.
cumulative|형|누적되는|The *cumulative* effect of the changes was large.|변화의 누적 효과는 컸습니다.
assure|동|보장하다, 장담하다|We *assure* you that the error will be fixed.|오류가 수정될 것임을 보장합니다.
burden|명|부담, 짐|The new tax is a *burden* on small shops.|새 세금은 작은 가게들에 부담입니다.
accessible|형|접근 가능한, 이용하기 쉬운|The museum is easily *accessible* by bus.|박물관은 버스로 쉽게 갈 수 있습니다.
inferior|형|열등한, 질이 낮은|The cheaper model is *inferior* in quality.|더 싼 모델은 품질이 떨어집니다.
contractor|명|도급업자, 계약업체|The *contractor* finished the roof in two days.|그 도급업자는 지붕을 이틀 만에 끝냈습니다.
distinct|형|뚜렷한, 별개의|The two brands have *distinct* styles.|두 브랜드는 뚜렷이 다른 스타일을 가지고 있습니다.
volunteer|명|자원봉사자|*Volunteers* will help set up the tables.|자원봉사자들이 탁자 설치를 도울 것입니다.
efficient|형|효율적인|The new system is more *efficient*.|새 시스템은 더 효율적입니다.
supportive|형|지원하는, 힘을 주는|My colleagues have been very *supportive*.|제 동료들은 큰 힘이 되어 주었습니다.
cuisine|명|요리(법)|The hotel restaurant serves French *cuisine*.|그 호텔 식당은 프랑스 요리를 제공합니다.
claim|명|청구; 주장|She filed a *claim* with the insurance company.|그 고객은 보험사에 청구서를 제출했습니다.
artificial|형|인공의|The drink contains no *artificial* colors.|그 음료에는 인공 색소가 들어 있지 않습니다.
uniform|형|균일한|The boxes are *uniform* in size.|그 상자들은 크기가 균일합니다.
exterior|명|외부, 외관|The *exterior* of the house needs paint.|집의 외부는 페인트칠이 필요합니다.
jeopardize|동|위태롭게 하다|Delays could *jeopardize* the whole project.|지연은 프로젝트 전체를 위태롭게 할 수 있습니다.
fatigue|명|피로|Long shifts can cause *fatigue*.|긴 교대 근무는 피로를 유발할 수 있습니다.
petition|명|청원(서)|Residents signed a *petition* for a new crosswalk.|주민들은 새 횡단보도를 위한 청원서에 서명했습니다.
campaign|명|캠페인, (조직적) 활동|The advertising *campaign* starts next week.|광고 캠페인은 다음 주에 시작됩니다.
diagnose|동|진단하다|The mechanic *diagnosed* the engine problem.|정비사가 엔진 문제를 진단했습니다.
privilege|명|특권, 특혜|Members enjoy special *privileges*.|회원은 특별한 혜택을 누립니다.
patron|명|(단골) 고객, 후원자|Library *patrons* may borrow ten books.|도서관 이용자는 책을 10권 빌릴 수 있습니다.
attract|동|끌다, 유치하다|The festival *attracts* thousands of tourists.|그 축제는 수천 명의 관광객을 끌어들입니다.
ultimately|부|궁극적으로, 결국|*Ultimately*, the decision is yours.|궁극적으로 결정은 당신의 몫입니다.
recession|명|불경기, 불황|Few stores survived the *recession*.|불황에서 살아남은 가게는 거의 없었습니다.
obstruct|동|막다, 방해하다|Do not *obstruct* the emergency exit.|비상구를 막지 마세요.
branch|명|지점|We are opening a new *branch* in Daegu.|우리는 대구에 새 지점을 엽니다.
applicant|명|지원자|Each *applicant* will be interviewed twice.|각 지원자는 두 번 면접을 볼 것입니다.
perspective|명|관점, 시각|The article offers a fresh *perspective*.|그 기사는 새로운 시각을 제시합니다.
profitable|형|수익성 있는|The airline became *profitable* last year.|그 항공사는 작년에 흑자로 돌아섰습니다.
avid|형|열심인, 열렬한|He is an *avid* reader of mystery novels.|그 사람은 추리 소설의 열렬한 독자입니다.
relatively|부|비교적|The test was *relatively* easy.|그 시험은 비교적 쉬웠습니다.
divert|동|우회시키다, 전용하다|Traffic was *diverted* around the accident.|차량들은 사고 지점을 우회했습니다.
indefinitely|부|무기한으로|The event has been postponed *indefinitely*.|그 행사는 무기한 연기되었습니다.
material|명|재료, 자료|The training *materials* are available online.|교육 자료는 온라인에서 볼 수 있습니다.
administer|동|관리하다, 집행하다|The foundation *administers* the scholarship program.|그 재단이 장학 프로그램을 관리합니다.
standard|명|기준, 표준|Our products meet international *standards*.|저희 제품은 국제 기준을 충족합니다.
integrity|명|청렴, 진실성|He is respected for his *integrity*.|그 대표는 청렴함으로 존경받습니다.
convenience|명|편의, 편리|Reply at your earliest *convenience*.|편하신 대로 빨리 답장해 주세요.
decorate|동|장식하다|Volunteers *decorated* the hall with flowers.|자원봉사자들이 홀을 꽃으로 장식했습니다.
refuse|동|거절하다|The driver *refused* to accept a tip.|그 기사는 팁 받기를 거절했습니다.
precipitation|명|강수(량)|No *precipitation* is expected this week.|이번 주에는 강수가 예상되지 않습니다.
issue|명|문제; (간행물의) 호|The article appears in the May *issue*.|그 기사는 5월호에 실렸습니다.
formula|명|공식, 제조법|The company changed its shampoo *formula*.|그 회사는 샴푸 제조법을 바꿨습니다.
persistent|형|끈질긴, 지속되는|The *persistent* rain delayed the work.|계속되는 비로 작업이 지연되었습니다.
instance|명|사례, 경우|In this *instance*, no fee will be charged.|이번 경우에는 요금이 부과되지 않습니다.
review|명|검토; 평, 후기|The hotel has excellent *reviews*.|그 호텔은 후기가 아주 좋습니다.
opportunity|명|기회|This is a great *opportunity* to learn.|이것은 배울 좋은 기회입니다.
widely|부|널리|The book is *widely* used in schools.|그 책은 학교에서 널리 쓰입니다.
behalf|명|이익, 대신|I am writing on *behalf* of the tenants.|세입자들을 대신하여 글을 씁니다.
baggage|명|수하물|*Baggage* claim is on the lower level.|수하물 찾는 곳은 아래층에 있습니다.
faithful|형|충실한|The store has many *faithful* customers.|그 가게에는 충실한 고객이 많습니다.
rearrange|동|재배열하다, 일정을 다시 잡다|We *rearranged* the furniture in the lobby.|우리는 로비의 가구를 다시 배치했습니다.
repair|동|수리하다|It took two weeks to *repair* the roof.|지붕을 수리하는 데 2주가 걸렸습니다.
sensible|형|합리적인, 분별 있는|Taking the train is the most *sensible* option.|기차를 타는 것이 가장 합리적인 선택입니다.
fertilizer|명|비료|Farmers use less *fertilizer* now.|농부들은 이제 비료를 덜 씁니다.
esteemed|형|존경받는|We are honored to host such *esteemed* guests.|이렇게 존경받는 손님들을 모시게 되어 영광입니다.
workload|명|업무량|Her *workload* has doubled this month.|그 직원의 업무량은 이번 달에 두 배가 되었습니다.
instruct|동|지시하다, 가르치다|Guests were *instructed* to wait outside.|손님들은 밖에서 기다리라는 지시를 받았습니다.
spectacular|형|장관을 이루는, 극적인|The rooftop offers *spectacular* views.|옥상에서는 멋진 전망을 볼 수 있습니다.
consignment|명|위탁(품), 배송물|The latest *consignment* of toys arrived today.|최근 장난감 배송물이 오늘 도착했습니다.
upgrade|동|업그레이드하다, 개선하다|We *upgraded* our computer network.|우리는 컴퓨터 네트워크를 업그레이드했습니다.
subscriber|명|구독자|The magazine has 40,000 *subscribers*.|그 잡지는 구독자가 4만 명입니다.
neighboring|형|이웃의, 인근의|Workers come from *neighboring* towns.|직원들은 인근 마을에서 옵니다.
reflect|동|반영하다|The price *reflects* the high quality.|그 가격은 높은 품질을 반영합니다.
bind|동|묶다, 구속하다|Both parties are *bound* by the agreement.|양측은 그 합의에 구속됩니다.
affect|동|영향을 미치다|The delay will not *affect* the final cost.|그 지연은 최종 비용에 영향을 미치지 않을 것입니다.
extension|명|연장; 내선 번호|She asked for an *extension* on the deadline.|그 직원은 마감 연장을 요청했습니다.
legible|형|읽기 쉬운|Please make sure your handwriting is *legible*.|글씨를 알아보기 쉽게 써 주세요.
reception|명|환영회, 연회; 접수처|A *reception* will follow the ceremony.|기념식 후에 연회가 있을 것입니다.
courier|명|택배 (회사), 배달원|The documents were sent by *courier*.|서류는 택배로 보내졌습니다.
catalog|명|카탈로그, 목록|Item numbers are listed in the *catalog*.|품목 번호는 카탈로그에 나와 있습니다.
entertain|동|접대하다, 즐겁게 하다|A jazz band will *entertain* the guests.|재즈 밴드가 손님들을 즐겁게 할 것입니다.
overhead|명|간접비, 운영비|Moving online reduced our *overhead*.|온라인으로 옮기면서 간접비가 줄었습니다.
leading|형|선도적인, 주요한|It is a *leading* maker of sports equipment.|그곳은 선도적인 스포츠 장비 제조업체입니다.
alter|동|변경하다, 고치다|We had to *alter* the design slightly.|우리는 디자인을 약간 변경해야 했습니다.
commercial|형|상업적인|The area is zoned for *commercial* use.|그 구역은 상업용으로 지정되어 있습니다.
garment|명|의복, 옷|Each *garment* is sewn by hand.|각 의복은 손으로 꿰맵니다.
degree|명|학위; 정도|She holds a *degree* in economics.|그 지원자는 경제학 학위가 있습니다.
prolong|동|연장하다, 길게 하다|Proper care will *prolong* the life of the engine.|적절한 관리는 엔진의 수명을 연장합니다.
respectful|형|존중하는, 공손한|Please be *respectful* of others.|다른 사람을 존중해 주세요.
flexible|형|융통성 있는, 유연한|We offer *flexible* working hours.|저희는 유연한 근무 시간을 제공합니다.
deny|동|부인하다, 거부하다|The bank *denied* his loan application.|은행은 그 사람의 대출 신청을 거절했습니다.
perpetual|형|끊임없는, 영구적인|The office is in *perpetual* motion.|그 사무실은 끊임없이 분주합니다.
charge|명|요금; 책임|Delivery is free of *charge*.|배송은 무료입니다.
disposal|명|처리, 처분|The *disposal* of batteries requires care.|배터리 처리는 주의가 필요합니다.
replacement|명|교체(품), 후임자|We are looking for a *replacement* for Mr. Shin.|우리는 신 씨의 후임자를 찾고 있습니다.
foundation|명|재단; 기초|The *foundation* supports young artists.|그 재단은 젊은 예술가들을 후원합니다.
switch|동|바꾸다, 전환하다|Many users *switched* to the new app.|많은 사용자가 새 앱으로 바꿨습니다.
meticulous|형|꼼꼼한, 세심한|She keeps *meticulous* records.|그 직원은 꼼꼼하게 기록합니다.
sculpture|명|조각(품)|A bronze *sculpture* stands in the lobby.|로비에 청동 조각품이 서 있습니다.
enlarge|동|확대하다|We plan to *enlarge* the parking area.|우리는 주차 공간을 확대할 계획입니다.
customs|명|세관|It took an hour to get through *customs*.|세관을 통과하는 데 한 시간이 걸렸습니다.
request|동|요청하다|You may *request* a late checkout.|늦은 체크아웃을 요청할 수 있습니다.
resolution|명|해결; 결의안|We hope for a quick *resolution* to the dispute.|우리는 분쟁이 빨리 해결되기를 바랍니다.
address|동|(문제를) 다루다; 연설하다|The memo *addresses* several common concerns.|그 회람은 몇 가지 흔한 우려 사항을 다룹니다.
realize|동|깨닫다; 실현하다|I did not *realize* the store was closed.|가게가 닫힌 줄 몰랐습니다.
remainder|명|나머지|The *remainder* is due upon delivery.|나머지 금액은 배송 시 지불합니다.
execute|동|실행하다|The plan was *executed* perfectly.|그 계획은 완벽하게 실행되었습니다.
variety|명|다양성, 여러 가지|The class covers a *variety* of topics.|그 수업은 다양한 주제를 다룹니다.
cautious|형|신중한, 조심스러운|Drivers should be *cautious* in the snow.|운전자들은 눈길에서 조심해야 합니다.
display|명|전시, 진열|The new watches are on *display*.|새 시계들이 진열되어 있습니다.
additional|형|추가의|*Additional* copies are available at the desk.|추가 사본은 데스크에서 받을 수 있습니다.
extremely|부|매우, 극도로|The roads are *extremely* icy today.|오늘 도로가 매우 미끄럽습니다.
overall|형|전반적인|The *overall* quality is excellent.|전반적인 품질이 훌륭합니다.
percentage|명|비율|A large *percentage* of buyers are students.|구매자의 상당수가 학생입니다.
chronological|형|연대순의|List your jobs in *chronological* order.|경력을 시간 순서대로 적으세요.
surrounding|형|주위의, 인근의|The *surrounding* area is full of cafés.|주변 지역에는 카페가 많습니다.
portfolio|명|작품집; 투자 자산 구성|Please send your *portfolio* with your résumé.|이력서와 함께 포트폴리오를 보내 주세요.
malfunction|명|오작동, 고장|The alarm went off because of a *malfunction*.|오작동으로 경보가 울렸습니다.
describe|동|묘사하다, 설명하다|Please *describe* the problem in detail.|문제를 자세히 설명해 주세요.
joint|형|공동의|The two firms issued a *joint* statement.|두 회사는 공동 성명을 발표했습니다.
absorb|동|흡수하다|This fabric *absorbs* moisture quickly.|이 직물은 습기를 빠르게 흡수합니다.
property|명|부동산, 재산|The *property* was sold for two million dollars.|그 부동산은 2백만 달러에 팔렸습니다.
celebrity|명|유명 인사|A *celebrity* chef will host the event.|유명 셰프가 행사를 진행할 것입니다.
luxurious|형|호화로운, 고급의|The spa offers *luxurious* treatments.|그 스파는 고급 관리를 제공합니다.
overwhelming|형|압도적인|The response to the ad was *overwhelming*.|그 광고에 대한 반응은 압도적이었습니다.
merge|동|합병하다|The two banks will *merge* in the fall.|두 은행은 가을에 합병할 것입니다.
belongings|명|소지품|Please take all your *belongings* with you.|소지품을 모두 챙기시기 바랍니다.
permit|명|허가증|A parking *permit* is required.|주차 허가증이 필요합니다.
authentic|형|진짜의, 정통의|The café serves *authentic* Thai food.|그 카페는 정통 태국 음식을 제공합니다.
legal|형|법률의, 합법적인|Ask our *legal* team to review the contract.|법무팀에 계약서 검토를 요청하세요.
technician|명|기술자|A *technician* will check the copier.|기술자가 복사기를 점검할 것입니다.
qualified|형|자격을 갖춘|We received many *qualified* applicants.|자격을 갖춘 지원자가 많았습니다.
research|명|연구, 조사|*Research* shows that breaks improve focus.|연구에 따르면 휴식은 집중력을 높입니다.
sanitary|형|위생적인|Food must be stored in *sanitary* conditions.|음식은 위생적인 상태로 보관해야 합니다.
proposal|명|제안(서)|The committee accepted our *proposal*.|위원회가 우리 제안을 받아들였습니다.
illegible|형|읽기 어려운|The signature is almost *illegible*.|그 서명은 거의 알아볼 수 없습니다.
source|명|원천, 출처|Tourism is a major *source* of income.|관광은 주요 수입원입니다.
initial|형|초기의, 처음의|The *initial* response has been positive.|초기 반응은 긍정적이었습니다.
luggage|명|짐, 수하물|You may leave your *luggage* at the desk.|짐은 데스크에 맡기셔도 됩니다.
charitable|형|자선의|The firm donates to *charitable* organizations.|그 회사는 자선 단체에 기부합니다.
accompany|동|동반하다, 동행하다|A receipt must *accompany* all returned items.|모든 반품에는 영수증이 동봉되어야 합니다.
intensive|형|집중적인|She took an *intensive* language course.|그 직원은 집중 어학 과정을 들었습니다.
lecture|명|강연, 강의|The *lecture* is open to the public.|그 강연은 일반인에게 공개됩니다.
reserve|동|예약하다; (권리를) 보유하다|I would like to *reserve* a table for four.|네 명 자리를 예약하고 싶습니다.
require|동|요구하다, 필요로 하다|This job *requires* a driver's license.|이 일에는 운전면허가 필요합니다.
modest|형|크지 않은, 겸손한|The firm reported a *modest* profit.|그 회사는 크지 않은 이익을 보고했습니다.
oppose|동|반대하다|Shop owners *oppose* the parking fee.|가게 주인들은 주차 요금에 반대합니다.
advantageous|형|유리한|The new location is *advantageous* for exporters.|새 위치는 수출업체에 유리합니다.
prove|동|증명하다; ~로 판명되다|The new ad *proved* very effective.|새 광고는 매우 효과적인 것으로 드러났습니다.
insufficient|형|불충분한|There is *insufficient* space for more desks.|책상을 더 놓기에는 공간이 부족합니다.
removal|명|제거|The price includes the *removal* of the old carpet.|가격에는 오래된 카펫 제거가 포함됩니다.
compromise|명|타협|Both sides finally reached a *compromise*.|양측은 마침내 타협에 이르렀습니다.
predominantly|부|주로, 대부분|The audience was *predominantly* young.|관객은 대부분 젊은 층이었습니다.
responsible|형|책임이 있는|She is *responsible* for training new staff.|그 직원은 신입 직원 교육을 책임집니다.
faulty|형|결함이 있는|The fire was caused by *faulty* wiring.|그 화재는 결함 있는 배선 때문에 발생했습니다.
achieve|동|달성하다|We *achieved* record sales in December.|우리는 12월에 기록적인 매출을 달성했습니다.
equip|동|갖추게 하다|Each room is *equipped* with a projector.|각 방에는 프로젝터가 갖추어져 있습니다.
package|명|소포; 일괄 상품|A *package* arrived for you this morning.|오늘 아침 당신에게 소포가 왔습니다.
stimulate|동|자극하다, 활성화하다|Lower taxes may *stimulate* the economy.|낮은 세금은 경제를 활성화할 수 있습니다.
focus|동|집중하다|The meeting will *focus* on customer service.|회의는 고객 서비스에 초점을 맞출 것입니다.
orientation|명|오리엔테이션, 예비 교육|New staff attend *orientation* on Monday.|신입 직원은 월요일에 오리엔테이션에 참석합니다.
permission|명|허가|You need written *permission* to film here.|이곳에서 촬영하려면 서면 허가가 필요합니다.
distract|동|주의를 산만하게 하다|Loud music can *distract* workers.|시끄러운 음악은 직원들의 주의를 산만하게 할 수 있습니다.
amend|동|(법·문서를) 수정하다|The contract was *amended* last week.|그 계약은 지난주에 수정되었습니다.
resolve|동|해결하다|The technician *resolved* the issue quickly.|기술자가 문제를 빠르게 해결했습니다.
fulfill|동|이행하다, 충족시키다|The factory cannot *fulfill* all the orders.|그 공장은 모든 주문을 처리할 수 없습니다.
definitely|부|확실히, 분명히|I would *definitely* recommend this hotel.|저는 이 호텔을 확실히 추천합니다.
unique|형|독특한, 유일한|Each piece of jewelry is *unique*.|각 장신구는 세상에 하나뿐입니다.
layout|명|배치, 구획|The *layout* of the store is confusing.|그 매장의 배치는 혼란스럽습니다.
magnificent|형|장엄한, 훌륭한|The room has a *magnificent* view of the sea.|그 방은 바다 전망이 훌륭합니다.
means|명|수단, 방법|The subway is the fastest *means* of transport.|지하철이 가장 빠른 교통수단입니다.
monopoly|명|독점|The firm once had a *monopoly* on phone service.|그 회사는 한때 전화 서비스를 독점했습니다.
justify|동|정당화하다|The results *justify* the high cost.|그 결과는 높은 비용을 정당화합니다.
grocery|명|식료품|The *grocery* store is open all night.|그 식료품점은 밤새 문을 엽니다.
economical|형|경제적인, 절약되는|The bus is the most *economical* choice.|버스가 가장 경제적인 선택입니다.
indicate|동|나타내다, 보여 주다|The survey *indicates* that most users are satisfied.|설문은 대부분의 사용자가 만족함을 보여 줍니다.
proper|형|적절한, 올바른|Wear *proper* safety gear at all times.|항상 적절한 안전 장비를 착용하세요.
convey|동|전달하다|The poster *conveys* a clear message.|그 포스터는 분명한 메시지를 전달합니다.
zealous|형|열성적인|The club has many *zealous* members.|그 동호회에는 열성적인 회원이 많습니다.
policy|명|정책, 방침; 보험 증권|Our return *policy* is printed on the receipt.|저희 반품 정책은 영수증에 인쇄되어 있습니다.
diminish|동|줄어들다, 약해지다|Interest in the product has *diminished*.|그 제품에 대한 관심이 줄었습니다.
earn|동|벌다, 얻다|You can *earn* points with every purchase.|구매할 때마다 포인트를 얻을 수 있습니다.
trivial|형|사소한|Do not worry about *trivial* mistakes.|사소한 실수는 걱정하지 마세요.
resemble|동|닮다|The new model *resembles* the old one.|새 모델은 예전 것과 닮았습니다.
violate|동|위반하다|The factory *violated* safety rules.|그 공장은 안전 규정을 위반했습니다.
vicinity|명|부근, 인근|There are two banks in the *vicinity*.|부근에 은행이 두 곳 있습니다.
instrumental|형|중요한 역할을 하는|She was *instrumental* in closing the deal.|그 직원은 거래를 성사시키는 데 중요한 역할을 했습니다.
rotate|동|교대하다, 회전하다|Employees *rotate* between day and night shifts.|직원들은 주간과 야간 근무를 교대로 합니다.
harvest|명|수확(량)|The apple *harvest* was excellent this year.|올해 사과 수확은 훌륭했습니다.
institute|명|기관, 협회|The *institute* offers evening classes.|그 기관은 저녁 수업을 제공합니다.
restore|동|복원하다, 회복시키다|Power was *restored* within an hour.|한 시간 이내에 전력이 복구되었습니다.
attach|동|첨부하다, 붙이다|I have *attached* my résumé to this e-mail.|이 이메일에 이력서를 첨부했습니다.
portable|형|휴대용의|The *portable* speaker weighs less than a kilogram.|그 휴대용 스피커는 1킬로그램이 안 됩니다.
refined|형|세련된, 정제된|The restaurant has a *refined* atmosphere.|그 식당은 분위기가 세련되었습니다.
entail|동|수반하다|The job *entails* frequent travel.|그 일은 잦은 출장을 수반합니다.
chemical|명|화학 물질|Store the *chemicals* in a cool place.|화학 물질은 서늘한 곳에 보관하세요.
explicit|형|명시적인, 분명한|The manual gives *explicit* instructions.|설명서는 분명한 지침을 제공합니다.
compose|동|구성하다; 작성하다|The panel is *composed* of five experts.|그 패널은 다섯 명의 전문가로 구성되어 있습니다.
surge|명|급증|There was a *surge* in online orders.|온라인 주문이 급증했습니다.
distinctive|형|독특한|The building has a *distinctive* green roof.|그 건물에는 독특한 초록색 지붕이 있습니다.
density|명|밀도|The city has a high population *density*.|그 도시는 인구 밀도가 높습니다.
former|형|이전의|The *former* owner still lives nearby.|이전 주인은 아직 근처에 삽니다.
pharmaceutical|형|제약의|She works for a *pharmaceutical* company.|그 연구원은 제약 회사에서 일합니다.
physician|명|의사, 내과 의사|Consult your *physician* before starting the diet.|식단을 시작하기 전에 의사와 상담하세요.
loyalty|명|충성(도)|The card rewards customer *loyalty*.|그 카드는 고객의 충성도에 보상합니다.
deplete|동|고갈시키다|Heavy use has *depleted* our paper supply.|많은 사용으로 종이 재고가 바닥났습니다.
probable|형|있을 것 같은, 개연성 있는|The *probable* cause was a gas leak.|유력한 원인은 가스 누출이었습니다.
pharmacist|명|약사|Ask the *pharmacist* about side effects.|부작용에 대해 약사에게 물어보세요.
dimension|명|치수, 크기|Check the *dimensions* of the desk before ordering.|주문하기 전에 책상 치수를 확인하세요.
browse|동|둘러보다|Customers can *browse* our catalog online.|고객은 온라인으로 카탈로그를 둘러볼 수 있습니다.
strategically|부|전략적으로|The store is *strategically* located near the station.|그 매장은 역 근처에 전략적으로 위치해 있습니다.
accountant|명|회계사|Our *accountant* prepares the tax forms.|우리 회계사가 세금 서류를 준비합니다.
pamphlet|명|소책자|The *pamphlet* lists nearby attractions.|그 소책자에는 인근 명소가 나와 있습니다.
approach|동|다가오다, 접근하다|The deadline is *approaching* quickly.|마감일이 빠르게 다가오고 있습니다.
target|명|목표, 대상|We met our sales *target* for the year.|우리는 올해 매출 목표를 달성했습니다.
consensus|명|합의, 의견 일치|The committee could not reach a *consensus*.|위원회는 합의에 이르지 못했습니다.
customize|동|맞춤 제작하다|You can *customize* the color of your bag.|가방 색을 맞춤 제작할 수 있습니다.
present|동|제시하다, 발표하다|Please *present* your ticket at the gate.|입구에서 표를 제시해 주세요.
demonstrate|동|시연하다, 보여 주다|The clerk *demonstrated* how to use the machine.|점원이 기계 사용법을 시연했습니다.
revitalize|동|활기를 되찾게 하다|The project will *revitalize* the old harbor.|그 사업은 오래된 항구에 활기를 되찾아 줄 것입니다.
recall|동|회수하다; 기억해 내다|The company *recalled* the faulty heaters.|그 회사는 결함 있는 히터를 회수했습니다.
council|명|의회|The city *council* approved the new park.|시의회가 새 공원을 승인했습니다.
prerequisite|명|전제 조건, 필수 조건|A driver's license is a *prerequisite* for the job.|운전면허는 그 일의 필수 조건입니다.
insert|동|삽입하다, 넣다|*Insert* your card and enter your PIN.|카드를 넣고 비밀번호를 입력하세요.
inclined|형|~하는 경향이 있는, ~하고 싶은|I am *inclined* to accept the offer.|저는 그 제안을 받아들이고 싶습니다.
guidance|명|지도, 안내|New staff work under the *guidance* of a senior employee.|신입 직원은 선배 직원의 지도 아래 일합니다.
remedy|명|해결책, 치료(약)|There is no quick *remedy* for the problem.|그 문제에는 빠른 해결책이 없습니다.
condense|동|요약하다, 압축하다|He *condensed* the report into two pages.|그 직원은 보고서를 두 페이지로 요약했습니다.
trial|명|시험 (사용); 재판|Sign up for a free 30-day *trial*.|30일 무료 체험을 신청하세요.
induce|동|유발하다, 유도하다|The discount *induced* many people to buy.|그 할인은 많은 사람이 구매하도록 유도했습니다.
wage|명|임금|The company raised its hourly *wage*.|그 회사는 시급을 인상했습니다.
acclaimed|형|호평받는|The *acclaimed* director will attend the premiere.|호평받는 그 감독이 시사회에 참석할 것입니다.
respond|동|응답하다|Please *respond* to this survey by Friday.|금요일까지 이 설문에 응답해 주세요.
intentionally|부|의도적으로|This page was *intentionally* left blank.|이 페이지는 의도적으로 비워 두었습니다.
retail|명|소매|The *retail* price is 30 dollars.|소매가는 30달러입니다.
transcript|명|성적 증명서; 녹취록|Send a copy of your college *transcript*.|대학 성적 증명서 사본을 보내세요.
potential|형|잠재적인|We met with several *potential* buyers.|우리는 잠재 구매자 몇 명을 만났습니다.
intersection|명|교차로|Turn left at the next *intersection*.|다음 교차로에서 좌회전하세요.
performance|명|실적, 성과; 공연|The engine's *performance* has improved.|엔진의 성능이 향상되었습니다.
clearance|명|재고 정리; 승인, 허가|The shop is holding a *clearance* sale.|그 가게는 재고 정리 세일을 하고 있습니다.
fascinating|형|매혹적인, 매우 흥미로운|The tour was *fascinating* from start to finish.|그 투어는 처음부터 끝까지 매우 흥미로웠습니다.
courtesy|명|공손함, 호의|The hotel provides a *courtesy* shuttle.|그 호텔은 무료 셔틀을 제공합니다.
board|동|탑승하다|Passengers may now *board* the plane.|승객들은 이제 비행기에 탑승할 수 있습니다.
edition|명|(간행물의) 판, 호|A new *edition* of the book came out.|그 책의 신판이 나왔습니다.
scheduled|형|예정된|The flight left at the *scheduled* time.|그 항공편은 예정된 시간에 출발했습니다.
clerical|형|사무직의|The position involves *clerical* duties.|그 직책은 사무 업무를 포함합니다.
occupied|형|사용 중인|All the meeting rooms are *occupied*.|모든 회의실이 사용 중입니다.
occupation|명|직업|Please write your *occupation* on the form.|양식에 직업을 적어 주세요.
version|명|판, 버전|Download the latest *version* of the app.|앱의 최신 버전을 내려받으세요.
machinery|명|기계(류)|Heavy *machinery* is used at the site.|그 현장에서는 중장비가 사용됩니다.
sample|명|견본, 샘플|Free *samples* are available at the counter.|카운터에서 무료 샘플을 받을 수 있습니다.
budget|명|예산|The renovation stayed within *budget*.|보수 공사는 예산 내에서 이루어졌습니다.
invest|동|투자하다|They *invested* heavily in new technology.|그들은 신기술에 많이 투자했습니다.
federal|형|연방 정부의|The project received *federal* funding.|그 프로젝트는 연방 정부의 자금을 받았습니다.
contemporary|형|현대의, 동시대의|The museum displays *contemporary* art.|그 미술관은 현대 미술을 전시합니다.
incomplete|형|불완전한, 미완성의|*Incomplete* forms will be returned.|불완전한 양식은 반려됩니다.
original|형|원래의, 독창적인|Return the item in its *original* packaging.|제품을 원래 포장 상태로 반품하세요.
reliance|명|의존, 의지|We must reduce our *reliance* on imports.|우리는 수입 의존을 줄여야 합니다.
dynamic|형|역동적인|We are looking for a *dynamic* leader.|우리는 역동적인 리더를 찾고 있습니다.
landscape|명|풍경; 조경|Tourists come to see the mountain *landscape*.|관광객들은 산의 풍경을 보러 옵니다.
consequently|부|그 결과, 따라서|The road was closed; *consequently*, we arrived late.|도로가 폐쇄되었고, 그 결과 우리는 늦게 도착했습니다.
commute|동|통근하다|Many residents *commute* by train.|많은 주민이 기차로 통근합니다.
terminal|명|터미널, 종점|International flights use *Terminal* 2.|국제선은 2터미널을 이용합니다.
journal|명|학술지, 저널|Her research appeared in a medical *journal*.|그 연구는 의학 학술지에 실렸습니다.
smoothly|부|순조롭게|The meeting went *smoothly*.|회의는 순조롭게 진행되었습니다.
operational|형|가동 중인, 운영의|The new plant is fully *operational*.|새 공장은 완전히 가동 중입니다.
disappointing|형|실망스러운|The test results were *disappointing*.|시험 결과는 실망스러웠습니다.
cancellation|명|취소|There is no fee for *cancellation* before Friday.|금요일 전 취소에는 수수료가 없습니다.
obvious|형|명백한|The benefits of the plan are *obvious*.|그 계획의 이점은 명백합니다.
possess|동|소유하다, 지니다|Applicants should *possess* strong writing skills.|지원자는 뛰어난 글쓰기 능력을 지녀야 합니다.
directory|명|안내 책자, 명부|Look up his extension in the staff *directory*.|직원 명부에서 내선 번호를 찾아보세요.
specialize|동|전문으로 하다|The firm *specializes* in tax law.|그 회사는 세법을 전문으로 합니다.
contract|명|계약(서)|Both parties signed the *contract*.|양측이 계약서에 서명했습니다.
morale|명|사기, 의욕|The bonus improved staff *morale*.|보너스는 직원들의 사기를 높였습니다.
deputy|명|부(副)책임자, 대리|The *deputy* director will chair the meeting.|부이사가 회의를 주재할 것입니다.
strategy|명|전략|The team presented a new marketing *strategy*.|그 팀은 새로운 마케팅 전략을 발표했습니다.
state|동|말하다, 명시하다|The sign *states* that parking is free.|표지판에는 주차가 무료라고 적혀 있습니다.
rewarding|형|보람 있는|Teaching is a *rewarding* career.|가르치는 일은 보람 있는 직업입니다.
decrease|동|줄다, 줄이다|Energy use *decreased* by ten percent.|에너지 사용량이 10퍼센트 줄었습니다.
laboratory|명|실험실, 연구소|Samples are tested in our *laboratory*.|샘플은 저희 실험실에서 검사됩니다.
locate|동|위치를 찾아내다; 위치시키다|I cannot *locate* the file you sent.|보내 주신 파일을 찾을 수 없습니다.
originate|동|시작되다, 비롯되다|The tradition *originated* in Spain.|그 전통은 스페인에서 시작되었습니다.
platform|명|승강장; 플랫폼|The train leaves from *platform* six.|열차는 6번 승강장에서 출발합니다.
aspiring|형|장차 ~가 되려는|The workshop is for *aspiring* writers.|그 워크숍은 작가 지망생을 위한 것입니다.
paperwork|명|서류 작업|There is a lot of *paperwork* to complete.|처리해야 할 서류 작업이 많습니다.
clarify|동|명확히 하다|Could you *clarify* the second point?|두 번째 요점을 명확히 설명해 주시겠어요?
incorporate|동|포함하다, 통합하다|The design *incorporates* natural light.|그 설계는 자연광을 활용합니다.
ingredient|명|재료, 성분|All the *ingredients* are grown locally.|모든 재료는 현지에서 재배됩니다.
combine|동|결합하다|The course *combines* theory and practice.|그 과정은 이론과 실습을 결합합니다.
device|명|기기, 장치|Please turn off all electronic *devices*.|모든 전자 기기를 꺼 주세요.
imminent|형|임박한|A decision on the merger is *imminent*.|합병에 대한 결정이 임박했습니다.
sparsely|부|드문드문, 희박하게|The valley is *sparsely* populated.|그 계곡은 인구가 희박합니다.
occasion|명|때, 행사|The cake was made for a special *occasion*.|그 케이크는 특별한 행사를 위해 만들어졌습니다.
output|명|생산량, 산출|Factory *output* rose by five percent.|공장 생산량이 5퍼센트 늘었습니다.
conclusive|형|결정적인|The test results were not *conclusive*.|검사 결과는 결정적이지 않았습니다.
infrastructure|명|사회 기반 시설|The government is investing in *infrastructure*.|정부는 사회 기반 시설에 투자하고 있습니다.
rational|형|합리적인, 이성적인|There must be a *rational* explanation.|합리적인 설명이 있을 것입니다.
casual|형|평상시의, 격식 없는|*Casual* clothing is allowed on Fridays.|금요일에는 평상복이 허용됩니다.
bilingual|형|2개 국어를 하는|The hotel is seeking *bilingual* staff.|그 호텔은 2개 국어를 하는 직원을 찾고 있습니다.
balance|명|잔액, 균형|Check your account *balance* online.|계좌 잔액을 온라인으로 확인하세요.
reassure|동|안심시키다|The manager *reassured* staff about their jobs.|매니저는 일자리에 대해 직원들을 안심시켰습니다.
premiere|명|(영화·연극의) 첫 공개, 초연|The film's *premiere* is on Friday.|그 영화의 첫 상영은 금요일입니다.
enormous|형|거대한, 막대한|The project required an *enormous* effort.|그 프로젝트에는 막대한 노력이 필요했습니다.
negotiate|동|협상하다|We *negotiated* a better price.|우리는 더 나은 가격을 협상했습니다.
outweigh|동|~보다 더 크다|The benefits *outweigh* the costs.|이익이 비용보다 큽니다.
considerate|형|사려 깊은|Please be *considerate* of other passengers.|다른 승객을 배려해 주세요.
object|동|반대하다|Residents *objected* to the new highway.|주민들은 새 고속도로에 반대했습니다.
interrupt|동|중단시키다, 방해하다|The broadcast was *interrupted* by a storm.|폭풍으로 방송이 중단되었습니다.
offer|명|제안, 제공|This special *offer* ends tonight.|이 특가 혜택은 오늘 밤 끝납니다.
phase|명|단계|The first *phase* of the project is complete.|프로젝트의 첫 단계가 끝났습니다.
optional|형|선택적인|The city tour is *optional*.|시내 투어는 선택 사항입니다.
deficit|명|적자, 부족액|The city faces a budget *deficit*.|그 시는 예산 적자에 직면해 있습니다.
consequence|명|결과|Late delivery can have serious *consequences*.|늦은 배송은 심각한 결과를 낳을 수 있습니다.
symptom|명|증상|Call a doctor if the *symptoms* continue.|증상이 계속되면 의사에게 전화하세요.
breakthrough|명|획기적 발전, 돌파구|Scientists announced a *breakthrough* in battery design.|과학자들은 배터리 설계의 획기적 발전을 발표했습니다.
poll|명|여론 조사|A recent *poll* shows support for the plan.|최근 여론 조사는 그 계획에 대한 지지를 보여 줍니다.
fraud|명|사기|The bank takes steps to prevent *fraud*.|은행은 사기를 막기 위한 조치를 취합니다.
expose|동|노출시키다|Do not *expose* the film to light.|필름을 빛에 노출시키지 마세요.
currently|부|현재|The position is *currently* open.|그 자리는 현재 비어 있습니다.
soar|동|급등하다, 치솟다|Temperatures *soared* over the weekend.|주말 동안 기온이 치솟았습니다.
monitor|동|관찰하다, 감시하다|Nurses *monitor* patients closely.|간호사들은 환자들을 면밀히 관찰합니다.
import|동|수입하다|The shop *imports* cheese from Italy.|그 가게는 이탈리아에서 치즈를 수입합니다.
extend|동|연장하다, 확장하다|The store will *extend* its hours in December.|그 매장은 12월에 영업시간을 연장할 것입니다.
aware|형|알고 있는|Please be *aware* that the road is closed.|그 도로가 폐쇄되었음을 유의하세요.
troubleshoot|동|문제를 찾아 해결하다|He can *troubleshoot* most network problems.|그 직원은 대부분의 네트워크 문제를 해결할 수 있습니다.
resign|동|사임하다|The director *resigned* for personal reasons.|그 이사는 개인적인 이유로 사임했습니다.
objective|명|목표|Our main *objective* is to increase sales.|우리의 주요 목표는 매출을 늘리는 것입니다.
adjustment|명|조정, 수정|We made a few *adjustments* to the schedule.|일정에 몇 가지 조정을 했습니다.
verdict|명|평결, 판단|The jury reached a *verdict* on Friday.|배심원단은 금요일에 평결을 내렸습니다.
universal|형|보편적인, 전 세계적인|Music has *universal* appeal.|음악은 보편적인 매력이 있습니다.
dwindle|동|점점 줄어들다|Supplies of fresh water are *dwindling*.|담수 공급이 점점 줄고 있습니다.
span|동|(기간·범위에) 걸치다|Her career *spanned* four decades.|그 배우의 경력은 40년에 걸쳐 있습니다.
survey|명|(설문) 조사|The *survey* takes five minutes.|그 설문 조사는 5분 걸립니다.
personalized|형|개인 맞춤의|The trainer offers *personalized* lessons.|그 트레이너는 개인 맞춤 수업을 제공합니다.
shuttle|명|왕복 버스, 셔틀|A free *shuttle* runs to the airport.|무료 셔틀이 공항까지 운행됩니다.
technical|형|기술적인|The flight was delayed for *technical* reasons.|기술적인 이유로 항공편이 지연되었습니다.
damage|명|손상, 피해|The storm caused serious *damage* to the roof.|폭풍은 지붕에 심각한 손상을 입혔습니다.
ethical|형|윤리적인|The company follows strict *ethical* standards.|그 회사는 엄격한 윤리 기준을 따릅니다.
desirable|형|바람직한, 가치 있는|Experience is *desirable* but not required.|경력은 우대하지만 필수는 아닙니다.
residential|형|주거의|It is a quiet *residential* area.|그곳은 조용한 주거 지역입니다.
patent|명|특허|The inventor applied for a *patent*.|그 발명가는 특허를 출원했습니다.
nearly|부|거의|*Nearly* 500 people attended the concert.|거의 500명이 콘서트에 참석했습니다.
encourage|동|권장하다, 격려하다|We *encourage* visitors to use public transportation.|방문객들에게 대중교통 이용을 권장합니다.
forward|동|전달하다, 전송하다|Please *forward* this message to your team.|이 메시지를 팀에 전달해 주세요.
exhibit|동|전시하다, 보이다|The artist will *exhibit* her work in Milan.|그 예술가는 밀라노에서 작품을 전시할 것입니다.
opponent|명|반대자, 상대|*Opponents* of the plan spoke at the meeting.|그 계획의 반대자들이 회의에서 발언했습니다.
latest|형|최신의|The shop carries the *latest* models.|그 가게는 최신 모델을 취급합니다.
principal|형|주요한|Tourism is the *principal* industry here.|관광은 이곳의 주요 산업입니다.
inspire|동|영감을 주다, 고무하다|The story *inspired* a popular film.|그 이야기는 인기 영화에 영감을 주었습니다.
vehicle|명|차량|Move your *vehicle* from the loading area.|하역 구역에서 차량을 옮겨 주세요.
modify|동|수정하다, 변경하다|You can *modify* your order within an hour.|한 시간 이내에 주문을 변경할 수 있습니다.
immediate|형|즉각적인|The problem needs *immediate* attention.|그 문제는 즉각적인 조치가 필요합니다.
routine|형|일상적인, 정기적인|It was just a *routine* inspection.|그것은 정기 점검일 뿐이었습니다.
circulate|동|배포하다, 순환하다|The memo was *circulated* to all departments.|그 회람은 모든 부서에 배포되었습니다.
examine|동|검사하다, 조사하다|The doctor *examined* the patient carefully.|의사가 환자를 주의 깊게 진찰했습니다.
invaluable|형|매우 귀중한|Your advice has been *invaluable*.|귀하의 조언은 매우 귀중했습니다.
manufacture|동|제조하다|The plant *manufactures* bicycle parts.|그 공장은 자전거 부품을 제조합니다.
lapse|명|실수; (시간의) 경과|The error was due to a *lapse* in concentration.|그 오류는 순간적인 집중력 저하 때문이었습니다.
confusing|형|혼란스러운|The signs in the station are *confusing*.|그 역의 표지판은 혼란스럽습니다.
faculty|명|교수진; 능력|The *faculty* voted to change the program.|교수진은 프로그램을 바꾸기로 투표했습니다.
supplier|명|공급업체|We changed our paper *supplier*.|우리는 종이 공급업체를 바꿨습니다.
develop|동|개발하다, 발전시키다|The team *developed* a new vaccine.|그 팀은 새 백신을 개발했습니다.
feature|명|특징, 기능|The phone has several new *features*.|그 전화기에는 새 기능이 여러 개 있습니다.
delighted|형|아주 기뻐하는|We are *delighted* to welcome you.|여러분을 맞이하게 되어 매우 기쁩니다.
alert|동|(위험을) 알리다|The app *alerts* users to unusual activity.|그 앱은 이상 활동을 사용자에게 알립니다.
improper|형|부적절한|*Improper* use may damage the device.|부적절한 사용은 기기를 손상시킬 수 있습니다.
domestic|형|국내의|*Domestic* flights leave from Terminal 1.|국내선은 1터미널에서 출발합니다.
random|형|무작위의|Bags are checked at *random*.|가방은 무작위로 검사됩니다.
complete|동|완료하다; 작성하다|Please *complete* the form in ink.|양식을 펜으로 작성해 주세요.
lawsuit|명|소송|The *lawsuit* was settled last month.|그 소송은 지난달에 합의되었습니다.
prohibit|동|금지하다|The rules *prohibit* smoking in the building.|규정은 건물 내 흡연을 금지합니다.
reservation|명|예약|We have a *reservation* under the name Choi.|최 씨 이름으로 예약했습니다.
entrust|동|맡기다, 위임하다|He was *entrusted* with the keys to the office.|그 직원은 사무실 열쇠를 맡았습니다.
partnership|명|제휴, 동업|The *partnership* has lasted twenty years.|그 제휴는 20년간 지속되었습니다.
robust|형|튼튼한, 탄탄한|The economy showed *robust* growth.|경제는 탄탄한 성장을 보였습니다.
motivate|동|동기를 부여하다|Praise can *motivate* employees.|칭찬은 직원들에게 동기를 부여할 수 있습니다.
bustling|형|북적거리는|The hotel overlooks a *bustling* market.|그 호텔은 북적거리는 시장을 내려다봅니다.
supervisor|명|상사, 감독관|Report any problems to your *supervisor*.|문제가 있으면 상사에게 보고하세요.
attentive|형|세심한, 주의 깊은|The waiters were *attentive* and friendly.|종업원들은 세심하고 친절했습니다.
emerge|동|나타나다, 부상하다|New markets are *emerging* in Asia.|아시아에서 새로운 시장이 떠오르고 있습니다.
status|명|상태, 지위|Check the *status* of your order online.|온라인으로 주문 상태를 확인하세요.
finding|명|조사 결과|The *findings* will be published in the spring.|조사 결과는 봄에 발표될 것입니다.
toll|명|통행료|Drivers pay a *toll* to use the bridge.|운전자들은 다리를 이용하려면 통행료를 냅니다.
calculate|동|계산하다|The website *calculates* shipping costs.|그 웹사이트는 배송비를 계산해 줍니다.
resulting|형|결과로 초래된|The storm and the *resulting* floods closed the road.|폭풍과 그로 인한 홍수로 도로가 폐쇄되었습니다.
trend|명|추세, 유행|The report describes recent market *trends*.|그 보고서는 최근 시장 추세를 설명합니다.
reschedule|동|일정을 변경하다|Can we *reschedule* our meeting for Friday?|회의를 금요일로 변경할 수 있을까요?
sluggish|형|부진한, 느린|Sales were *sluggish* in the first quarter.|1분기 매출은 부진했습니다.
secure|동|확보하다|We *secured* funding for the new clinic.|우리는 새 진료소를 위한 자금을 확보했습니다.
contact|동|연락하다|*Contact* the front desk for assistance.|도움이 필요하면 안내 데스크에 연락하세요.
permanent|형|영구적인, 정규직의|She was offered a *permanent* position.|그 직원은 정규직을 제안받았습니다.
include|동|포함하다|The price *includes* breakfast.|가격에는 아침 식사가 포함됩니다.
contain|동|포함하다|This product *contains* nuts.|이 제품에는 견과류가 들어 있습니다.
inevitable|형|피할 수 없는|Some delays are *inevitable*.|어느 정도의 지연은 불가피합니다.
conserve|동|아끼다, 보존하다|Turn off the lights to *conserve* energy.|에너지를 아끼기 위해 불을 끄세요.
architect|명|건축가|The *architect* designed an open lobby.|건축가는 개방형 로비를 설계했습니다.
decade|명|10년|She has worked here for over a *decade*.|그 직원은 이곳에서 10년 넘게 일했습니다.
partial|형|부분적인|Customers received a *partial* refund.|고객들은 부분 환불을 받았습니다.
settle|동|해결하다; 정착하다|They *settled* the matter privately.|그들은 그 문제를 비공개로 해결했습니다.
identify|동|확인하다, 식별하다|We have *identified* the source of the problem.|우리는 문제의 원인을 확인했습니다.
voucher|명|상품권, 할인권|Each guest receives a drink *voucher*.|손님마다 음료 이용권을 받습니다.
elegant|형|우아한|The lobby has an *elegant* design.|로비는 디자인이 우아합니다.
anniversary|명|기념일|The store is celebrating its tenth *anniversary*.|그 매장은 10주년을 기념하고 있습니다.
accessory|명|부속품, 액세서리|Phone *accessories* are sold on the second floor.|휴대폰 액세서리는 2층에서 판매합니다.
identical|형|동일한, 똑같은|The two bags are nearly *identical*.|두 가방은 거의 똑같습니다.
proof|명|증거, 증명|Bring *proof* of purchase to get a refund.|환불을 받으려면 구매 증빙을 가져오세요.
newly|부|새로, 최근에|The *newly* opened gym offers free classes.|새로 문을 연 체육관은 무료 수업을 제공합니다.
scenic|형|경치가 좋은|Take the *scenic* route along the coast.|해안을 따라 경치 좋은 길로 가세요.
steep|형|가파른; 너무 비싼|The path to the temple is *steep*.|절로 가는 길은 가파릅니다.
turbulence|명|난기류|The plane experienced some *turbulence*.|비행기는 난기류를 만났습니다.
provisional|형|임시의, 잠정적인|A *provisional* license is valid for a year.|임시 면허는 1년간 유효합니다.
purify|동|정화하다|The device *purifies* the air in a room.|그 기기는 방 안의 공기를 정화합니다.
accomplish|동|성취하다, 해내다|The team *accomplished* its goal ahead of schedule.|그 팀은 예정보다 일찍 목표를 달성했습니다.
integrate|동|통합하다|The two systems will be *integrated* by May.|두 시스템은 5월까지 통합될 것입니다.
stress|동|강조하다|The coach *stressed* the need for practice.|코치는 연습의 필요성을 강조했습니다.
remarkable|형|놀라운, 주목할 만한|The team made *remarkable* progress.|그 팀은 놀라운 진전을 이루었습니다.
mild|형|온화한, 순한|The region has *mild* winters.|그 지역은 겨울이 온화합니다.
municipal|형|시의, 지방 자치제의|The *municipal* library is closed today.|시립 도서관은 오늘 문을 닫습니다.
inhabitant|명|주민|The island has fewer than 200 *inhabitants*.|그 섬의 주민은 200명이 안 됩니다.
delicate|형|섬세한, 깨지기 쉬운|Wash *delicate* fabrics by hand.|섬세한 직물은 손으로 세탁하세요.
wholesale|형|도매의|We buy fruit at *wholesale* prices.|우리는 과일을 도매가로 삽니다.
inaccurate|형|부정확한|The map was old and *inaccurate*.|그 지도는 오래되고 부정확했습니다.
statement|명|성명; 명세서|Your bank *statement* will arrive by mail.|은행 거래 명세서가 우편으로 도착할 것입니다.
reasonable|형|합리적인, (가격이) 적당한|The prices here are *reasonable*.|이곳 가격은 적당합니다.
purchase|명|구매(품)|Keep the receipt for your *purchase*.|구매 영수증을 보관하세요.
comprise|동|~로 구성되다, 포함하다|The complex *comprises* three office towers.|그 단지는 세 개의 사무용 건물로 구성됩니다.
shift|명|교대 근무; 변화|The night *shift* begins at eleven.|야간 근무는 11시에 시작합니다.
idle|형|가동되지 않는, 놀고 있는|The machines sat *idle* for a week.|기계들은 일주일 동안 가동되지 않았습니다.
nutritious|형|영양가 있는|The cafeteria serves *nutritious* meals.|그 구내식당은 영양가 있는 식사를 제공합니다.
clause|명|(계약의) 조항|Read the *clause* about early termination.|조기 해지에 관한 조항을 읽으세요.
uphold|동|지지하다, 유지하다|We *uphold* high standards of service.|저희는 높은 서비스 수준을 유지합니다.
nominal|형|아주 적은; 명목상의|There is a *nominal* fee for parking.|주차에는 아주 적은 요금이 있습니다.
cease|동|중단하다, 그치다|The shop will *cease* operations in July.|그 가게는 7월에 영업을 중단할 것입니다.
minimum|명|최소한도|Orders must meet a *minimum* of 20 dollars.|주문은 최소 20달러가 되어야 합니다.
typically|부|보통, 전형적으로|Repairs *typically* take three days.|수리는 보통 3일 걸립니다.
infer|동|추론하다|What can be *inferred* about the company?|그 회사에 대해 무엇을 추론할 수 있습니까?
consent|명|동의|Photos cannot be used without your *consent*.|사진은 귀하의 동의 없이 사용할 수 없습니다.
household|명|가정, 가구|Every *household* received a copy of the notice.|모든 가구가 공지문을 한 부씩 받았습니다.
overhaul|명|전면 점검, 정비|The heating system needs a complete *overhaul*.|난방 시스템은 전면적인 정비가 필요합니다.
imply|동|암시하다|The letter *implies* that the job is still open.|그 편지는 그 자리가 아직 비어 있음을 암시합니다.
outnumber|동|~보다 수가 많다|Tourists *outnumber* residents in the summer.|여름에는 관광객이 주민보다 많습니다.
irregular|형|불규칙한|He works *irregular* hours.|그 직원은 불규칙한 시간에 일합니다.
compile|동|(자료를) 모아 정리하다|The intern *compiled* a list of suppliers.|인턴이 공급업체 목록을 정리했습니다.
affix|동|붙이다, 부착하다|*Affix* the label to the front of the box.|상자 앞면에 라벨을 붙이세요.
crucial|형|결정적인, 매우 중요한|Timing is *crucial* in this business.|이 사업에서는 시기가 매우 중요합니다.
intern|명|인턴, 수습 직원|The *intern* will help with research.|인턴이 조사를 도울 것입니다.
major|형|주요한, 큰|The city is planning a *major* road project.|시는 대규모 도로 사업을 계획하고 있습니다.
critical|형|매우 중요한; 비판적인|Teamwork is *critical* to our success.|팀워크는 우리의 성공에 매우 중요합니다.
novelty|명|새로움, 참신함|The *novelty* of the game soon wore off.|그 게임의 새로움은 곧 사라졌습니다.
discretion|명|재량; 신중함|Bonuses are given at the manager's *discretion*.|보너스는 매니저의 재량으로 지급됩니다.
payroll|명|급여 (대장), 급여 지급 업무|She works in the *payroll* department.|그 직원은 급여 부서에서 일합니다.
excessive|형|지나친, 과도한|The manager warned against *excessive* spending.|매니저는 과도한 지출을 경고했습니다.
auction|명|경매|The painting was sold at *auction*.|그 그림은 경매에서 팔렸습니다.
cargo|명|화물|The ship was carrying *cargo* from Chile.|그 배는 칠레에서 온 화물을 싣고 있었습니다.
figure|명|수치; 인물|The sales *figures* look strong this month.|이번 달 매출 수치가 좋아 보입니다.
outgoing|형|외향적인; 떠나는|We held a dinner for the *outgoing* president.|우리는 물러나는 회장을 위해 만찬을 열었습니다.
lack|명|부족, 결핍|The event was canceled due to a *lack* of interest.|관심 부족으로 그 행사는 취소되었습니다.
testify|동|증언하다|Two witnesses *testified* in court.|목격자 두 명이 법정에서 증언했습니다.
tolerate|동|참다, 용인하다|The company does not *tolerate* rude behavior.|그 회사는 무례한 행동을 용인하지 않습니다.
distribute|동|나누어 주다, 유통하다|Flyers were *distributed* at the station.|역에서 전단이 배포되었습니다.
inflation|명|물가 상승, 인플레이션|*Inflation* slowed in the third quarter.|3분기에 물가 상승이 둔화되었습니다.
consist|동|~로 이루어져 있다|The course *consists* of eight lessons.|그 과정은 8개의 수업으로 이루어져 있습니다.
expand|동|확장하다|The chain plans to *expand* into Europe.|그 체인은 유럽으로 확장할 계획입니다.
eventually|부|결국, 마침내|We *eventually* found a parking space.|우리는 결국 주차 공간을 찾았습니다.
practice|명|관행, 업무; 연습|It is standard *practice* to check references.|신원 조회는 일반적인 관행입니다.
repeatedly|부|반복해서|The customer called *repeatedly* about the order.|그 고객은 주문 건으로 반복해서 전화했습니다.
interfere|동|방해하다, 간섭하다|Noise can *interfere* with concentration.|소음은 집중을 방해할 수 있습니다.
previous|형|이전의|No *previous* experience is needed.|이전 경력은 필요하지 않습니다.
convert|동|전환하다, 바꾸다|The warehouse was *converted* into apartments.|그 창고는 아파트로 개조되었습니다.
yield|동|산출하다, (결과를) 내다|The study *yielded* useful results.|그 연구는 유용한 결과를 냈습니다.
successor|명|후임자|The board has not named a *successor*.|이사회는 아직 후임자를 지명하지 않았습니다.
lengthy|형|긴, 장황한|The approval process is *lengthy*.|승인 절차가 깁니다.
protocol|명|규약, 절차|Follow the security *protocol* when entering.|들어올 때 보안 절차를 따르세요.
transit|명|운송, 통과; 교통|The vase was damaged in *transit*.|그 꽃병은 운송 중에 손상되었습니다.
unpaid|형|미지급의, 무급의|He took two weeks of *unpaid* leave.|그 직원은 2주간 무급 휴가를 냈습니다.
influence|명|영향(력)|Reviews have a strong *influence* on buyers.|후기는 구매자에게 큰 영향을 줍니다.
individual|명|개인|Two *individuals* won the top prize.|두 사람이 최고상을 받았습니다.
accelerate|동|가속화하다|The company plans to *accelerate* its expansion.|그 회사는 확장을 가속화할 계획입니다.
threaten|동|위협하다|Heavy snow *threatened* to close the road.|폭설로 도로가 폐쇄될 위기였습니다.
existing|형|기존의|The offer is for *existing* customers only.|그 혜택은 기존 고객만을 위한 것입니다.
habitually|부|습관적으로|He is *habitually* early for meetings.|그 직원은 습관적으로 회의에 일찍 옵니다.
dependent|형|의존하는|The town is *dependent* on tourism.|그 마을은 관광업에 의존합니다.
celebrate|동|기념하다, 축하하다|We *celebrated* the opening with a small party.|우리는 작은 파티로 개업을 축하했습니다.
improve|동|개선하다, 나아지다|We are working to *improve* our website.|우리는 웹사이트를 개선하려고 노력하고 있습니다.
embrace|동|(기꺼이) 받아들이다|Older customers have *embraced* online banking.|고령 고객들도 온라인 뱅킹을 받아들였습니다.
gross|형|총계의, (공제 전) 전체의|His *gross* income rose last year.|그 사람의 총소득은 작년에 증가했습니다.
innovation|명|혁신|The company is known for *innovation*.|그 회사는 혁신으로 유명합니다.
overnight|부|밤사이에|The package was shipped *overnight*.|그 소포는 밤사이에 배송되었습니다.
royalty|명|저작권 사용료, 인세|The author receives a *royalty* on each copy.|저자는 한 권마다 인세를 받습니다.
exchange|동|교환하다|You may *exchange* the shirt for another size.|셔츠를 다른 사이즈로 교환할 수 있습니다.
amount|명|양, 액수|The total *amount* is printed on the receipt.|총액은 영수증에 인쇄되어 있습니다.
supplement|동|보충하다|She *supplements* her income by teaching.|그 사람은 강의로 수입을 보충합니다.
regional|형|지역의|The *regional* office is in Jeonju.|지역 사무소는 전주에 있습니다.
constraint|명|제약|Budget *constraints* forced us to delay the project.|예산 제약으로 프로젝트를 미뤄야 했습니다.
unlikely|형|~할 것 같지 않은|The store is *unlikely* to open on time.|그 가게는 제때 문을 열 것 같지 않습니다.
recognize|동|인정하다, 알아보다|The city *recognized* her for her volunteer work.|시는 그 시민의 봉사 활동을 표창했습니다.
conscious|형|의식하는|Shoppers are more price *conscious* than before.|쇼핑객들은 전보다 가격을 더 의식합니다.
apparel|명|의류|The store sells sports *apparel*.|그 매장은 스포츠 의류를 판매합니다.
zoning|명|(도시 계획의) 구역 지정|New *zoning* rules allow taller buildings.|새 구역 지정 규정은 더 높은 건물을 허용합니다.
progress|명|진전, 진행|We are making good *progress* on the report.|보고서 작업이 잘 진행되고 있습니다.
slot|명|자리, 시간대; 구멍|There is an open *slot* at three o'clock.|3시에 빈 시간이 있습니다.
omit|동|빠뜨리다, 생략하다|Her name was *omitted* from the list by mistake.|그 직원의 이름이 실수로 목록에서 빠졌습니다.
component|명|부품, 구성 요소|The factory makes electronic *components*.|그 공장은 전자 부품을 만듭니다.
lavish|형|호화로운|The company threw a *lavish* party.|그 회사는 호화로운 파티를 열었습니다.
receipt|명|영수증; 수령|Refunds require the original *receipt*.|환불에는 영수증 원본이 필요합니다.
prosper|동|번영하다|The town *prospered* after the railway opened.|철도가 개통된 후 그 마을은 번영했습니다.
prototype|명|시제품, 원형|Engineers tested the first *prototype*.|엔지니어들이 첫 시제품을 시험했습니다.
statistics|명|통계|The *statistics* show a drop in accidents.|통계는 사고 감소를 보여 줍니다.
conceal|동|숨기다|The wires are *concealed* behind the wall.|전선은 벽 뒤에 숨겨져 있습니다.
highlight|동|강조하다|The speech *highlighted* the need for training.|그 연설은 교육의 필요성을 강조했습니다.
slightly|부|약간|The new model is *slightly* larger.|새 모델은 약간 더 큽니다.
factor|명|요인|Location is an important *factor* in the decision.|위치는 결정에 중요한 요인입니다.
rapidly|부|빠르게|The company is growing *rapidly*.|그 회사는 빠르게 성장하고 있습니다.
demand|명|수요, 요구|*Demand* for electric cars is rising.|전기차 수요가 늘고 있습니다.
currency|명|통화, 화폐|You can exchange *currency* at the airport.|공항에서 환전할 수 있습니다.
trigger|동|촉발하다, 유발하다|Smoke will *trigger* the alarm.|연기가 경보를 울리게 할 것입니다.
treatment|명|치료, 처리; 대우|The *treatment* lasts about an hour.|그 치료는 한 시간 정도 걸립니다.
barely|부|간신히, 거의 ~않다|We *barely* made it to the airport on time.|우리는 간신히 제시간에 공항에 도착했습니다.
barrier|명|장벽, 장애물|Language can be a *barrier* to trade.|언어는 무역의 장벽이 될 수 있습니다.
normally|부|보통, 정상적으로|Orders *normally* arrive within a week.|주문품은 보통 일주일 이내에 도착합니다.
demanding|형|(일이) 힘든, 요구가 많은|Nursing is a *demanding* job.|간호는 힘든 직업입니다.
fixture|명|고정 설비, 붙박이 설비|New lighting *fixtures* were installed.|새 조명 설비가 설치되었습니다.
occur|동|발생하다|The error *occurred* during the update.|그 오류는 업데이트 중에 발생했습니다.
enthusiastic|형|열정적인|The crowd was *enthusiastic* about the show.|관객들은 공연에 열광했습니다.
vacancy|명|빈방; 공석|The motel has no *vacancies* tonight.|그 모텔은 오늘 밤 빈방이 없습니다.
solution|명|해결책|We need a long-term *solution*.|우리는 장기적인 해결책이 필요합니다.
quote|명|견적(가)|The movers gave us a *quote* of 400 dollars.|이삿짐 업체는 400달러의 견적을 냈습니다.
participate|동|참가하다|Over 80 firms will *participate* in the fair.|80개가 넘는 회사가 박람회에 참가할 것입니다.
instantly|부|즉시|Payment is confirmed *instantly*.|결제는 즉시 확인됩니다.
seasonal|형|계절적인, 계절에 따른|The farm hires *seasonal* workers.|그 농장은 계절 근로자를 고용합니다.
inconvenience|명|불편|We apologize for any *inconvenience*.|불편을 드려 죄송합니다.
concept|명|개념, 구상|The designer explained the *concept* behind the logo.|디자이너가 로고에 담긴 개념을 설명했습니다.
curriculum|명|교육 과정|The school updated its *curriculum*.|그 학교는 교육 과정을 새롭게 했습니다.
recipient|명|수령인, 수상자|The *recipient* must sign for the package.|수령인은 소포를 받고 서명해야 합니다.
preference|명|선호(도)|Let us know your seating *preference*.|선호하는 좌석을 알려 주세요.
unanimous|형|만장일치의|The vote was *unanimous*.|투표는 만장일치였습니다.
carton|명|상자, 갑|Each *carton* holds twelve bottles.|각 상자에는 병 12개가 들어갑니다.
acquaint|동|익숙하게 하다|Please *acquaint* yourself with the new system.|새 시스템을 익혀 두시기 바랍니다.
penalty|명|벌금, 위약금|There is a *penalty* for late payment.|연체에는 벌금이 있습니다.
consideration|명|고려, 숙고|After careful *consideration*, we chose the first design.|신중히 고려한 끝에 우리는 첫 번째 디자인을 골랐습니다.
characteristic|명|특징|Strength is a key *characteristic* of this material.|강도는 이 소재의 핵심 특징입니다.
inspection|명|점검, 검사|The restaurant passed its health *inspection*.|그 식당은 위생 점검을 통과했습니다.
limited|형|제한된, 한정된|Seating is *limited*, so register early.|좌석이 한정되어 있으니 일찍 등록하세요.
fare|명|(교통) 요금|Bus *fares* will go up in January.|버스 요금이 1월에 오를 것입니다.
promotional|형|홍보의|We handed out *promotional* items.|우리는 홍보용 물품을 나눠 주었습니다.
awkward|형|어색한, 불편한|The box is *awkward* to carry.|그 상자는 들고 가기 불편합니다.
minimize|동|최소화하다|The design *minimizes* noise.|그 설계는 소음을 최소화합니다.
welfare|명|복지, 안녕|The program promotes employee *welfare*.|그 프로그램은 직원 복지를 증진합니다.
unfavorable|형|불리한, 호의적이지 않은|The product received *unfavorable* reviews.|그 제품은 좋지 않은 평가를 받았습니다.
direct|동|안내하다; 지시하다|Please *direct* your questions to Mr. Yoon.|질문은 윤 씨에게 해 주세요.
enterprise|명|기업, 사업|She runs a small family *enterprise*.|그 사람은 작은 가족 기업을 운영합니다.
sharply|부|급격히|Prices rose *sharply* in January.|1월에 가격이 급격히 올랐습니다.
refer|동|참조하다, 언급하다|Please *refer* to the attached map.|첨부된 지도를 참조하세요.
bargain|명|싸게 산 물건, 특가품|These boots were a real *bargain*.|이 부츠는 정말 싸게 산 물건입니다.
thrive|동|번창하다, 잘 자라다|These plants *thrive* in shade.|이 식물들은 그늘에서 잘 자랍니다.
cater|동|음식을 공급하다; 요구에 맞추다|The resort *caters* to families with children.|그 리조트는 자녀가 있는 가족의 요구에 맞춥니다.
shipment|명|배송(품), 선적|The *shipment* should arrive tomorrow.|배송품은 내일 도착할 것입니다.
veteran|명|베테랑, 노련한 사람|He is a *veteran* of the hotel industry.|그 사람은 호텔 업계의 베테랑입니다.
validate|동|확인하다, 인증하다|The clerk will *validate* your parking ticket.|직원이 주차권을 확인해 드릴 것입니다.
license|명|면허(증), 허가|You need a *license* to sell food here.|이곳에서 음식을 팔려면 허가가 필요합니다.
contestant|명|(대회) 참가자|Each *contestant* will receive a small gift.|각 참가자는 작은 선물을 받을 것입니다.
generous|형|후한, 관대한|Thank you for your *generous* donation.|후한 기부에 감사드립니다.
minor|형|사소한, 작은|The car had only *minor* damage.|그 차는 경미한 손상만 입었습니다.
severe|형|심각한, 극심한|The airport closed due to *severe* weather.|극심한 악천후로 공항이 폐쇄되었습니다.
beneficial|형|유익한, 이로운|The training was *beneficial* to everyone.|그 교육은 모두에게 유익했습니다.
civic|형|시민의, 시의|The concert will be held at the *civic* center.|콘서트는 시민 회관에서 열릴 것입니다.
departure|명|출발|*Departure* is scheduled for 6 a.m.|출발은 오전 6시로 예정되어 있습니다.
humid|형|습한|Summers here are hot and *humid*.|이곳 여름은 덥고 습합니다.
quality|명|품질, 질|We check the *quality* of every product.|저희는 모든 제품의 품질을 확인합니다.
lend|동|빌려주다|The library *lends* laptops to students.|그 도서관은 학생들에게 노트북을 빌려줍니다.
tactic|명|전술, 작전|The store tried a new sales *tactic*.|그 매장은 새로운 판매 전술을 시도했습니다.
industrious|형|근면한|The town is known for its *industrious* people.|그 마을은 근면한 사람들로 유명합니다.
urge|동|촉구하다, 강력히 권하다|Officials *urged* residents to save water.|당국은 주민들에게 물 절약을 촉구했습니다.
delay|명|지연|We apologize for the *delay* in shipping.|배송 지연에 대해 사과드립니다.
apparatus|명|기구, 장치|The gym has all the latest *apparatus*.|그 체육관에는 최신 기구가 모두 있습니다.
miscellaneous|형|기타의, 잡다한|Put these costs under *miscellaneous* expenses.|이 비용은 기타 경비에 넣으세요.
therapy|명|치료, 요법|He is receiving physical *therapy*.|그 환자는 물리 치료를 받고 있습니다.
prefer|동|선호하다|Most customers *prefer* to shop online.|대부분의 고객은 온라인 쇼핑을 선호합니다.
usage|명|사용(량)|Water *usage* rises in the summer.|여름에는 물 사용량이 늘어납니다.
susceptible|형|영향받기 쉬운, 취약한|The crops are *susceptible* to frost.|그 작물은 서리에 취약합니다.
reputation|명|평판, 명성|The firm has a good *reputation*.|그 회사는 평판이 좋습니다.
dominant|형|지배적인, 우세한|The firm has a *dominant* position in the market.|그 회사는 시장에서 우세한 위치에 있습니다.
professional|형|전문적인, 직업의|We offer *professional* cleaning services.|저희는 전문 청소 서비스를 제공합니다.
occupancy|명|(건물·객실의) 사용, 점유|Hotel *occupancy* is highest in August.|호텔 객실 이용률은 8월에 가장 높습니다.
memorable|형|기억에 남는|The trip was truly *memorable*.|그 여행은 정말 기억에 남았습니다.
astute|형|기민한, 영리한|She is known for her *astute* business decisions.|그 대표는 기민한 사업 결정으로 유명합니다.
incident|명|사건, 일|Report any safety *incident* to your supervisor.|안전사고는 상사에게 보고하세요.
advertise|동|광고하다|The sale was *advertised* in the local paper.|그 할인 행사는 지역 신문에 광고되었습니다.
priority|명|우선순위|Safety is our top *priority*.|안전이 우리의 최우선 사항입니다.
satisfactory|형|만족스러운|The test results were *satisfactory*.|시험 결과는 만족스러웠습니다.
supposedly|부|아마, 추정상|The hotel is *supposedly* the oldest in the city.|그 호텔은 이 도시에서 가장 오래되었다고들 합니다.
principle|명|원칙, 원리|The company was founded on the *principle* of fairness.|그 회사는 공정의 원칙 위에 세워졌습니다.
admission|명|입장(료); 입학|*Admission* to the exhibit is free on Sundays.|일요일에는 전시회 입장이 무료입니다.
impressive|형|인상적인|The sales team had an *impressive* year.|영업팀은 인상적인 한 해를 보냈습니다.
pursue|동|추구하다, 추진하다|She left to *pursue* a career in music.|그 직원은 음악 경력을 추구하려고 떠났습니다.
merit|명|장점, 가치|Each proposal will be judged on its *merits*.|각 제안은 그 자체의 가치로 평가될 것입니다.
altogether|부|완전히; 모두 합쳐|The factory stopped production *altogether*.|그 공장은 생산을 완전히 중단했습니다.
outcome|명|결과|We are pleased with the *outcome* of the talks.|우리는 회담 결과에 만족합니다.
lodging|명|숙소, 숙박|The fee covers meals and *lodging*.|그 요금에는 식사와 숙박이 포함됩니다.
waterproof|형|방수의|These boots are *waterproof*.|이 부츠는 방수입니다.
assume|동|(책임을) 맡다; 추정하다|He will *assume* the role of manager in June.|그 직원은 6월에 매니저 직책을 맡을 것입니다.
raise|동|올리다; (자금을) 모으다|The landlord *raised* the rent.|집주인이 집세를 올렸습니다.
entrepreneur|명|기업가|The young *entrepreneur* started two companies.|그 젊은 기업가는 회사 두 곳을 창업했습니다.
rating|명|평점, 등급|The restaurant has a five-star *rating*.|그 식당은 별 다섯 개 등급입니다.
prevail|동|만연하다, 우세하다|Calm weather will *prevail* all week.|일주일 내내 잔잔한 날씨가 계속될 것입니다.
sturdy|형|튼튼한, 견고한|The table is light but *sturdy*.|그 탁자는 가볍지만 튼튼합니다.
grateful|형|감사하는|We are *grateful* for your support.|여러분의 지원에 감사드립니다.
proofread|동|교정보다|Always *proofread* your letters before mailing them.|편지를 보내기 전에 항상 교정을 보세요.
unavoidable|형|피할 수 없는|The price increase was *unavoidable*.|가격 인상은 불가피했습니다.
urgent|형|긴급한|I have an *urgent* message for Ms. Bell.|벨 씨에게 긴급한 메시지가 있습니다.
optimistic|형|낙관적인|Analysts are *optimistic* about the economy.|분석가들은 경제를 낙관합니다.
primarily|부|주로|The magazine is *primarily* for teachers.|그 잡지는 주로 교사를 위한 것입니다.
essential|형|필수적인|Good communication is *essential* in this role.|이 역할에는 원활한 의사소통이 필수적입니다.
associate|동|관련시키다|There are costs *associated* with moving.|이사와 관련된 비용이 있습니다.
elaborate|형|정교한, 공들인|The hotel is known for its *elaborate* decorations.|그 호텔은 정교한 장식으로 유명합니다.
remind|동|상기시키다|Please *remind* me to call the bank.|은행에 전화하라고 제게 알려 주세요.
circumstance|명|상황, 사정|Refunds are given only in special *circumstances*.|환불은 특별한 상황에서만 이루어집니다.
fragile|형|깨지기 쉬운|Mark the box as *fragile*.|상자에 '깨지기 쉬움'이라고 표시하세요.
profession|명|직업, 전문직|She is an engineer by *profession*.|그 사람의 직업은 엔지니어입니다.
synthetic|형|합성의, 인조의|The jacket is made of *synthetic* material.|그 재킷은 합성 소재로 만들어졌습니다.
precisely|부|정확히|The show starts at *precisely* eight o'clock.|공연은 정확히 8시에 시작합니다.
collapse|동|무너지다, 붕괴하다|The old shed *collapsed* during the storm.|그 오래된 헛간은 폭풍 때 무너졌습니다.
finalize|동|마무리 짓다|We hope to *finalize* the contract today.|오늘 계약을 마무리하고 싶습니다.
minutes|명|회의록|The secretary will send out the *minutes*.|비서가 회의록을 보낼 것입니다.
verbal|형|구두의, 말로 된|They made a *verbal* agreement.|그들은 구두로 합의했습니다.
assist|동|돕다|Our staff will *assist* you with your luggage.|저희 직원이 짐을 도와드리겠습니다.
determine|동|결정하다, 알아내다|Experts are trying to *determine* the cause.|전문가들이 원인을 알아내려고 하고 있습니다.
attempt|명|시도|The second *attempt* to start the engine worked.|엔진을 켜려는 두 번째 시도는 성공했습니다.
situated|형|위치한|The hotel is *situated* near the lake.|그 호텔은 호수 근처에 위치해 있습니다.
rural|형|시골의|Bus service is limited in *rural* areas.|시골 지역에는 버스 편이 제한적입니다.
approval|명|승인|The plan needs the board's *approval*.|그 계획은 이사회의 승인이 필요합니다.
predict|동|예측하다|Experts *predict* a rise in oil prices.|전문가들은 유가 상승을 예측합니다.
honor|동|기리다; (약속을) 지키다|The dinner will *honor* retiring employees.|그 만찬은 퇴직하는 직원들을 기리는 자리입니다.
controversial|형|논란이 많은|The mayor made a *controversial* decision.|시장은 논란이 많은 결정을 내렸습니다.
salvage|동|구조하다, 건져 내다|They *salvaged* some furniture from the flood.|그들은 홍수에서 가구 일부를 건져 냈습니다.
summarize|동|요약하다|Please *summarize* the main points.|요점을 요약해 주세요.
vaguely|부|모호하게, 어렴풋이|I *vaguely* remember meeting him.|그 사람을 만난 기억이 어렴풋이 납니다.
complicated|형|복잡한|The instructions were too *complicated*.|설명서가 너무 복잡했습니다.
plant|명|공장; 식물|The *plant* runs 24 hours a day.|그 공장은 하루 24시간 가동됩니다.
customary|형|관례적인|It is *customary* to tip in this country.|이 나라에서는 팁을 주는 것이 관례입니다.
experienced|형|경험 많은, 숙련된|We hire only *experienced* drivers.|우리는 숙련된 운전기사만 채용합니다.
refurbish|동|새로 단장하다|The hotel was *refurbished* last winter.|그 호텔은 지난겨울 새로 단장했습니다.
transport|동|수송하다|The goods are *transported* by rail.|그 상품들은 철도로 수송됩니다.
plausible|형|그럴듯한, 타당해 보이는|His explanation seemed *plausible*.|그 직원의 설명은 그럴듯해 보였습니다.
withstand|동|견뎌 내다|The tent can *withstand* strong winds.|그 텐트는 강한 바람을 견딜 수 있습니다.
banquet|명|연회|The awards *banquet* begins at seven.|시상식 연회는 7시에 시작합니다.
unload|동|짐을 내리다|Workers *unloaded* the truck.|직원들이 트럭에서 짐을 내렸습니다.
archive|명|기록 보관소|Old photographs are stored in the *archive*.|오래된 사진은 기록 보관소에 보관됩니다.
genuine|형|진짜의, 진심 어린|The bag is made of *genuine* leather.|그 가방은 진짜 가죽으로 만들어졌습니다.
procedure|명|절차|Follow the standard safety *procedures*.|표준 안전 절차를 따르세요.
demolish|동|철거하다|The old theater will be *demolished* in May.|그 오래된 극장은 5월에 철거될 것입니다.
beneficiary|명|수혜자, 수령인|The hospital is the main *beneficiary* of the fund.|그 병원이 기금의 주요 수혜자입니다.
effective|형|효과적인; 시행되는|The new prices are *effective* March 1.|새 가격은 3월 1일부터 시행됩니다.
transform|동|완전히 바꾸다, 변형시키다|The project *transformed* the old factory.|그 사업은 오래된 공장을 완전히 바꿔 놓았습니다.
align|동|맞추다, 정렬하다|The project *aligns* with our long-term goals.|그 프로젝트는 우리의 장기 목표에 부합합니다.
retire|동|은퇴하다|He plans to *retire* next spring.|그 직원은 내년 봄에 은퇴할 계획입니다.
organize|동|조직하다, 준비하다|She *organized* a charity run.|그 직원은 자선 달리기를 준비했습니다.
preserve|동|보존하다|The group works to *preserve* old buildings.|그 단체는 오래된 건물을 보존하려고 활동합니다.
redundant|형|불필요한, 여분의|Remove any *redundant* words from the text.|글에서 불필요한 단어를 빼세요.
outskirts|명|교외, 변두리|The plant is on the *outskirts* of town.|그 공장은 시 외곽에 있습니다.
maintenance|명|유지 보수, 정비|The pool is closed for *maintenance*.|수영장은 정비로 문을 닫았습니다.
inherit|동|물려받다|He *inherited* the farm from his uncle.|그 농부는 삼촌에게서 농장을 물려받았습니다.
suggest|동|제안하다; 암시하다|He *suggested* a different approach.|그 직원은 다른 접근법을 제안했습니다.
officially|부|공식적으로|The bridge *officially* opens on Monday.|그 다리는 월요일에 공식적으로 개통합니다.
destination|명|목적지|The island is a popular tourist *destination*.|그 섬은 인기 있는 관광지입니다.
specimen|명|견본, 표본|The museum displays rare plant *specimens*.|그 박물관은 희귀 식물 표본을 전시합니다.
patience|명|인내심|Thank you for your *patience* during the repairs.|보수 기간 동안 기다려 주셔서 감사합니다.
instrument|명|기구; 악기|The lab bought new measuring *instruments*.|그 연구실은 새 측정 기구를 샀습니다.
capable|형|~할 수 있는, 유능한|The machine is *capable* of printing in color.|그 기계는 컬러 인쇄가 가능합니다.
systematic|형|체계적인|We need a more *systematic* approach.|우리는 더 체계적인 접근이 필요합니다.
criterion|명|기준|Price is not the only *criterion*.|가격이 유일한 기준은 아닙니다.
loan|명|대출|She applied for a small business *loan*.|그 사람은 소상공인 대출을 신청했습니다.
gauge|동|측정하다, 판단하다|The survey helps us *gauge* customer interest.|그 설문은 고객의 관심을 가늠하는 데 도움이 됩니다.
decisive|형|결정적인, 단호한|Customer service was a *decisive* factor.|고객 서비스가 결정적인 요인이었습니다.
position|명|직책; 위치|I am writing to apply for the *position* of editor.|편집자 직에 지원하고자 글을 씁니다.
detailed|형|상세한|The guide includes *detailed* maps.|그 안내서에는 상세한 지도가 들어 있습니다.
outdated|형|구식의, 낡은|The software is *outdated* and slow.|그 소프트웨어는 구식이고 느립니다.
resource|명|자원, 자료|The library is a valuable *resource*.|도서관은 귀중한 자원입니다.
advocate|동|지지하다, 옹호하다|The group *advocates* safer working conditions.|그 단체는 더 안전한 근무 환경을 지지합니다.
recommend|동|추천하다, 권하다|I *recommend* the grilled salmon.|구운 연어를 추천합니다.
familiar|형|익숙한, 잘 아는|Are you *familiar* with this software?|이 소프트웨어를 잘 아시나요?
treasurer|명|회계 담당자|The club's *treasurer* keeps the accounts.|그 동호회의 회계 담당자가 장부를 관리합니다.
various|형|다양한|The shirt comes in *various* colors.|그 셔츠는 다양한 색상으로 나옵니다.
definitive|형|최종적인, 확정적인|There is no *definitive* answer yet.|아직 확정적인 답은 없습니다.
extraordinary|형|비범한, 대단한|The chef has an *extraordinary* talent.|그 셰프는 비범한 재능이 있습니다.
subsidize|동|보조금을 지급하다|The city *subsidizes* public transport.|시는 대중교통에 보조금을 지급합니다.
advisable|형|권할 만한, 바람직한|It is *advisable* to book tickets early.|표를 일찍 예매하는 것이 바람직합니다.
conduct|동|실시하다, 수행하다|We *conducted* a survey of our customers.|우리는 고객을 대상으로 설문을 실시했습니다.
leisure|명|여가|The hotel has excellent *leisure* facilities.|그 호텔에는 훌륭한 여가 시설이 있습니다.
representative|명|대표자, 담당 직원|A sales *representative* will call you back.|영업 담당자가 다시 전화드릴 것입니다.
announce|동|발표하다|The CEO *announced* her retirement on Monday.|그 최고경영자는 월요일에 은퇴를 발표했습니다.
intermediate|형|중급의|The class is for *intermediate* learners.|그 수업은 중급 학습자를 위한 것입니다.
maintain|동|유지하다, 관리하다|It is expensive to *maintain* an old building.|오래된 건물을 유지하는 데는 돈이 많이 듭니다.
worthwhile|형|가치 있는|The trip was long but *worthwhile*.|그 여행은 길었지만 가치 있었습니다.
unexpectedly|부|예상치 못하게|The speaker left *unexpectedly*.|연사가 예상치 못하게 떠났습니다.
productivity|명|생산성|Good lighting can increase *productivity*.|좋은 조명은 생산성을 높일 수 있습니다.
reminder|명|상기시켜 주는 것, 알림|This is a *reminder* that your bill is due.|청구서 납부 기한이 되었음을 알려 드립니다.
dissatisfied|형|불만족한|*Dissatisfied* customers may request a refund.|불만족한 고객은 환불을 요청할 수 있습니다.
foreseeable|형|예측할 수 있는|Prices will stay low for the *foreseeable* future.|당분간 가격은 낮게 유지될 것입니다.
feedback|명|의견, 피드백|We welcome *feedback* from our guests.|저희는 손님들의 의견을 환영합니다.
levy|동|(세금을) 부과하다|The state *levies* a tax on hotel stays.|그 주는 호텔 숙박에 세금을 부과합니다.
reject|동|거부하다, 거절하다|The board *rejected* the proposal.|이사회가 그 제안을 거부했습니다.
textile|명|직물, 섬유|The region is known for its *textiles*.|그 지역은 직물로 유명합니다.
diverse|형|다양한|The city has a *diverse* population.|그 도시에는 다양한 사람들이 삽니다.
aspect|명|측면|We discussed every *aspect* of the plan.|우리는 그 계획의 모든 측면을 논의했습니다.
dispute|명|분쟁, 논쟁|The *dispute* was settled out of court.|그 분쟁은 법정 밖에서 해결되었습니다.
relieve|동|덜어 주다, 완화하다|This cream *relieves* dry skin.|이 크림은 건조한 피부를 완화합니다.
recognition|명|인정, 표창|He received an award in *recognition* of his service.|그 직원은 공로를 인정받아 상을 받았습니다.
retreat|명|수련회; 후퇴|The staff *retreat* is in October.|직원 수련회는 10월에 있습니다.
client|명|고객, 의뢰인|The lawyer met with a new *client*.|그 변호사는 새 의뢰인을 만났습니다.
automate|동|자동화하다|The factory *automated* its packing line.|그 공장은 포장 라인을 자동화했습니다.
auditorium|명|강당|The lecture will be held in the main *auditorium*.|강연은 대강당에서 열릴 것입니다.
accurate|형|정확한|Please make sure the figures are *accurate*.|수치가 정확한지 확인해 주세요.
abide|동|(규칙을) 따르다|All guests must *abide* by the hotel rules.|모든 투숙객은 호텔 규칙을 따라야 합니다.
scope|명|범위|That question is beyond the *scope* of the study.|그 질문은 연구 범위를 벗어납니다.
launch|동|출시하다, 시작하다|We will *launch* the product in September.|우리는 9월에 그 제품을 출시할 것입니다.
regulate|동|규제하다, 조절하다|This switch *regulates* the temperature.|이 스위치는 온도를 조절합니다.
compelling|형|설득력 있는, 눈을 뗄 수 없는|The report makes a *compelling* case for change.|그 보고서는 변화의 필요성을 설득력 있게 제시합니다.
legitimate|형|정당한, 합법적인|She had a *legitimate* reason for being late.|그 직원은 늦은 정당한 이유가 있었습니다.
largely|부|주로, 대체로|The success was *largely* due to good timing.|성공은 주로 좋은 시기 덕분이었습니다.
certified|형|공인된, 자격증이 있는|All of our trainers are *certified*.|저희 트레이너는 모두 자격증이 있습니다.
background|명|배경, 경력|She has a *background* in engineering.|그 지원자는 공학 분야 경력이 있습니다.
route|명|노선, 경로|The bus *route* has changed.|버스 노선이 바뀌었습니다.
keen|형|열심인, 예리한|He has a *keen* interest in photography.|그 직원은 사진에 큰 관심이 있습니다.
complaint|명|불만, 항의|We received several *complaints* about the noise.|우리는 소음에 대한 불만을 여러 건 접수했습니다.
noticeable|형|뚜렷한, 눈에 띄는|There was a *noticeable* improvement in quality.|품질이 눈에 띄게 좋아졌습니다.
responsive|형|즉각 반응하는|The support team is very *responsive*.|지원팀은 응대가 매우 빠릅니다.
pioneer|명|개척자, 선구자|He was a *pioneer* in solar energy.|그 과학자는 태양 에너지의 선구자였습니다.
savings|명|저축(액), 절약|She put her *savings* into the business.|그 사장은 저축한 돈을 사업에 넣었습니다.
regular|형|정기적인, 규칙적인|The machine needs *regular* cleaning.|그 기계는 정기적인 청소가 필요합니다.
suitable|형|적합한|The film is *suitable* for children.|그 영화는 어린이에게 적합합니다.
forthcoming|형|다가오는, 곧 나올|Her *forthcoming* book is about gardening.|그 작가의 곧 나올 책은 원예에 관한 것입니다.
overcharge|동|바가지를 씌우다, 과다 청구하다|The restaurant *overcharged* us by ten dollars.|그 식당은 우리에게 10달러를 더 청구했습니다.
widespread|형|광범위한, 널리 퍼진|The storm caused *widespread* power cuts.|폭풍으로 광범위한 정전이 발생했습니다.
excess|형|초과한|There is a fee for *excess* baggage.|초과 수하물에는 요금이 있습니다.
insist|동|주장하다, 고집하다|The client *insisted* on seeing the manager.|그 고객은 매니저를 만나겠다고 고집했습니다.
cordially|부|진심으로, 정중히|You are *cordially* invited to our reception.|저희 연회에 정중히 초대합니다.
consult|동|상담하다, 참고하다|*Consult* the manual before calling us.|전화하기 전에 설명서를 참고하세요.
prevalent|형|널리 퍼진, 일반적인|Remote work is *prevalent* in this field.|이 분야에서는 재택근무가 일반적입니다.
neglect|동|소홀히 하다|Do not *neglect* regular maintenance.|정기 정비를 소홀히 하지 마세요.
skilled|형|숙련된|There is a shortage of *skilled* workers.|숙련된 근로자가 부족합니다.
trainee|명|교육생, 수습생|Each *trainee* receives a handbook.|각 교육생은 안내서를 받습니다.
broaden|동|넓히다|Travel can *broaden* your perspective.|여행은 시야를 넓혀 줄 수 있습니다.
subcontractor|명|하청업체|The electrical work was done by a *subcontractor*.|전기 공사는 하청업체가 했습니다.
reliable|형|믿을 만한|We need a more *reliable* supplier.|우리는 더 믿을 만한 공급업체가 필요합니다.
preclude|동|막다, 배제하다|The injury *precludes* him from playing.|그 선수는 부상으로 경기에 뛸 수 없습니다.
ventilation|명|환기|The kitchen needs better *ventilation*.|그 부엌은 환기가 더 잘되어야 합니다.
rival|명|경쟁자|The two companies are longtime *rivals*.|두 회사는 오랜 경쟁자입니다.
remote|형|외딴; 원격의|The lodge is in a *remote* area.|그 산장은 외딴 지역에 있습니다.
critic|명|비평가|Food *critics* praised the new restaurant.|음식 비평가들이 새 식당을 칭찬했습니다.
vast|형|방대한, 광대한|The library has a *vast* collection of maps.|그 도서관은 방대한 지도 소장품을 보유하고 있습니다.
outlook|명|전망|The *outlook* for the industry is bright.|그 업계의 전망은 밝습니다.
handout|명|유인물|Please take a *handout* before you sit down.|앉기 전에 유인물을 가져가세요.
interact|동|상호 작용하다, 소통하다|The job requires you to *interact* with customers.|그 일은 고객과 소통하는 것을 요구합니다.
fundamental|형|근본적인, 기본적인|Trust is *fundamental* to good business.|신뢰는 좋은 사업의 기본입니다.
gain|동|얻다|Interns *gain* valuable work experience.|인턴들은 귀중한 업무 경험을 얻습니다.
undertake|동|착수하다, 떠맡다|The city will *undertake* road repairs in May.|시는 5월에 도로 보수에 착수할 것입니다.
plentiful|형|풍부한|Fresh vegetables are *plentiful* in summer.|여름에는 신선한 채소가 풍부합니다.
contrary|형|반대의|*Contrary* to expectations, prices fell.|예상과 반대로 가격이 떨어졌습니다.
stable|형|안정적인|Prices have been *stable* for months.|가격은 몇 달째 안정적입니다.
renew|동|갱신하다|I need to *renew* my passport.|여권을 갱신해야 합니다.
excursion|명|(짧은) 여행, 소풍|The cruise includes several shore *excursions*.|그 크루즈에는 여러 차례의 육지 관광이 포함됩니다.
certificate|명|증명서, 수료증|Participants will receive a *certificate*.|참가자들은 수료증을 받게 됩니다.
encounter|동|마주치다, 직면하다|Call us if you *encounter* any difficulties.|어려움을 겪으면 전화 주세요.
similarly|부|비슷하게, 마찬가지로|The two products are *similarly* priced.|두 제품은 가격이 비슷합니다.
populate|동|거주하다|The coast is densely *populated*.|그 해안은 인구가 밀집해 있습니다.
utility|명|(전기·수도 등) 공공 설비|*Utilities* are included in the rent.|공과금은 집세에 포함되어 있습니다.
endure|동|견디다, 지속되다|The bridge was built to *endure* strong winds.|그 다리는 강풍을 견디도록 지어졌습니다.
interest|명|관심; 이자|The account pays two percent *interest*.|그 계좌는 2퍼센트의 이자를 줍니다.
outfit|명|옷 (한 벌), 복장|She bought a new *outfit* for the interview.|그 지원자는 면접을 위해 새 옷을 샀습니다.
debt|명|빚, 부채|The company paid off its *debt* in five years.|그 회사는 5년 만에 빚을 다 갚았습니다.
perceive|동|인식하다, 여기다|The brand is *perceived* as expensive.|그 브랜드는 비싸다고 인식됩니다.
devote|동|(시간·노력을) 바치다|She *devoted* her career to teaching.|그 교사는 평생을 교육에 바쳤습니다.
enable|동|가능하게 하다|The app *enables* users to pay by phone.|그 앱은 사용자가 휴대폰으로 결제할 수 있게 합니다.
superior|형|우수한|The leather is of *superior* quality.|그 가죽은 품질이 우수합니다.
roughly|부|대략|The two rooms are *roughly* the same size.|두 방은 크기가 대략 같습니다.
recur|동|재발하다|Call us if the problem *recurs*.|문제가 재발하면 전화 주세요.
incidental|형|부수적인|Guests must pay for *incidental* charges.|부대 비용은 투숙객이 지불해야 합니다.
workshop|명|워크숍, 연수|The *workshop* is limited to twenty people.|그 워크숍은 20명으로 제한됩니다.
brisk|형|활발한, 호황의|Business has been *brisk* all summer.|여름 내내 장사가 잘되었습니다.
vivid|형|생생한, 선명한|The screen produces *vivid* colors.|그 화면은 선명한 색을 냅니다.
exemplary|형|모범적인|She was praised for her *exemplary* work.|그 직원은 모범적인 업무로 칭찬받았습니다.
comparable|형|비슷한, 비교할 만한|The two hotels are *comparable* in price.|두 호텔은 가격이 비슷합니다.
discourage|동|막다, 단념시키다|High prices *discourage* new customers.|높은 가격은 신규 고객을 주저하게 만듭니다.
rental|명|대여, 임대|The *rental* includes insurance.|대여에는 보험이 포함됩니다.
pertinent|형|관련 있는, 적절한|Bring all *pertinent* documents to the interview.|면접에 관련 서류를 모두 가져오세요.
appropriate|형|적절한|Please wear *appropriate* shoes for the hike.|등산에 적절한 신발을 신으세요.
convince|동|납득시키다, 설득하다|She *convinced* the client to sign the deal.|그 직원은 고객이 계약에 서명하도록 설득했습니다.
fluent|형|유창한|She is *fluent* in three languages.|그 직원은 3개 국어에 유창합니다.
brief|형|간단한, 짧은|The speaker gave a *brief* introduction.|연사는 간단한 소개를 했습니다.
`;
const DAY = 50;
const WORDS = RAW.trim().split('\n').map((l, i) => {
  const [w, pos, ko, ex, tr] = l.split('|');
  return { w, pos, ko, ex, tr, day: Math.floor(i / DAY) + 1 };
});
const DAYS = Math.ceil(WORDS.length / DAY);
