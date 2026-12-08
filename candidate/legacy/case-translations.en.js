(() => {
  'use strict';

  const translations = Object.freeze({
    'lc-1': Object.freeze({
      sourceFingerprint: 'baf8e375',
      title: 'Wages delayed for two months',
      desc: 'A student works under an employment contract. The employer has not paid wages for two months and has given no explanation. What is an appropriate next step?',
      law: 'Labour Code of the Republic of Kazakhstan, Article 113',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1500000414',
      options: Object.freeze([
        'Take no action and wait until the wages are paid.',
        'Take money from the cash register on your own.',
        'Send a written request, keep relevant records, and check the official route for seeking help from the labour inspectorate or a court.',
        'Threaten the employer with posts on social media.'
      ]),
      explanation: 'Article 113 requires wages to be paid at least once a month, no later than the first ten days of the following month. If wages are not paid in full and on time, the employer must pay the outstanding amount and a statutory late-payment penalty for each overdue calendar day. Keep relevant records and verify the current complaint procedure with an official source. This is a learning scenario, not individual legal advice.'
    }),
    'lc-2': Object.freeze({
      sourceFingerprint: '9938bbf7',
      title: 'Hiring a 16-year-old student',
      desc: 'A 16-year-old student wants to work as a waiter at a café during the summer break. What rules apply to the employment contract and working hours?',
      law: 'Labour Code of the Republic of Kazakhstan, Articles 31, 33, 69 and 76',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1500000414',
      options: Object.freeze([
        'An employment contract may be concluded from age 16; working time for employees aged 16–18 must not exceed 36 hours per week.',
        'Anyone under 18 is completely prohibited from formal employment.',
        'The student may work based only on an oral agreement, without an employment contract.',
        'The employer may schedule a 12-hour night shift.'
      ]),
      explanation: 'Article 31 allows an employment contract from age 16. Article 33 requires the employment contract to be concluded in writing. Article 69 limits working time for employees aged 16–18 to 36 hours per week, and Article 76 prohibits night work for employees under 18. Article 31 requires a legal representative to sign in the specific cases listed in paragraph 2; its general age-16 rule in paragraph 1 does not state that requirement. Other restrictions may apply to particular types of work. This is a learning scenario, not individual legal advice.'
    }),
    'lc-3': Object.freeze({
      sourceFingerprint: 'b2e22927',
      title: 'Returning a jacket that is still in good condition',
      desc: 'A buyer purchases a jacket and later finds that the size does not fit. Five days have passed; it has not been worn, and its tags and receipt are intact. The shop refuses to accept it. What can the buyer request?',
      law: 'Law of the Republic of Kazakhstan On Protection of Consumer Rights, Articles 14 and 30',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/Z100000274_',
      options: Object.freeze([
        'The shop is right; money is returned only if the item has a factory defect.',
        'The buyer may request an exchange within 14 calendar days; if the seller does not have the required item for exchange, the buyer may request a refund, subject to statutory exceptions.',
        'An exchange or return is allowed only on the day of purchase.',
        'The shop must return only 50% of the price.'
      ]),
      explanation: 'Article 14 provides a right to exchange a non-food item of proper quality within 14 days after it is transferred to the buyer. Article 30 requires the item to be unused, with its marketable condition, consumer properties, seals and labels preserved; where the seller lacks the required goods for exchange, the buyer may return the item and receive the amount paid. Statutory exceptions apply. This is a learning scenario, not individual legal advice.'
    }),
    'lc-4': Object.freeze({
      sourceFingerprint: '03b0f240',
      title: 'Shelf price differs from the checkout price',
      desc: 'A supermarket shelf shows a price of 2,500 tenge for coffee, but the checkout charges 3,200 tenge. The cashier says the price label has not yet been changed. What may the buyer request?',
      law: 'Law of the Republic of Kazakhstan On Protection of Consumer Rights, Article 24(12)',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/Z100000274_',
      options: Object.freeze([
        'The buyer must pay the 3,200 tenge shown at checkout.',
        'The buyer may request the item be sold at the 2,500 tenge price shown on the shelf.',
        'The buyer may issue a fine to the store administration.',
        'The buyer may take the item without paying.'
      ]),
      explanation: 'Paragraph 12 of Article 24 requires a seller to indicate the price on the price label and to sell the item at that displayed price. The buyer may request the 2,500 tenge shelf price. This is a learning scenario, not individual legal advice.'
    }),
    'lc-5': Object.freeze({
      sourceFingerprint: '751318a4',
      title: 'Identity document held as collateral and personal-data requests',
      desc: 'For a one-time guest visit to a fitness club, an administrator asks to keep the original identity document as collateral or photograph it. What should the visitor do?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Article 494; Law on Personal Data and Its Protection, Article 7',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/Z1300000094',
      options: Object.freeze([
        'Agree: any private organization may keep an identity document as collateral and copy all its data.',
        'Do not leave the original as collateral. Ask for the legal basis and specific purpose for collecting data, and provide only what is necessary; paper-copy collection is subject to statutory restrictions and exceptions.',
        'A gym must always scan every visitor’s identity document, even without a stated purpose.',
        'The visitor may take the document from the administrator by force.'
      ]),
      explanation: 'Article 494 of the Code on Administrative Offences addresses unlawful seizure of identity documents and accepting them as collateral. Article 7 of the Personal Data Law requires a lawful basis and specific, predetermined purposes, prohibits excessive collection, and restricts collection of paper copies of identity documents subject to statutory exceptions. A request to photograph a document should be assessed separately: ask the organization to explain its legal basis, purpose, and retention period. This is a learning scenario, not individual legal advice.'
    }),
    'lc-6': Object.freeze({
      sourceFingerprint: 'c9cefd00',
      title: 'Suspicious call requesting a 1414 code',
      desc: 'A caller claiming to work for a delivery service asks you to disclose a one-time code sent from 1414 to confirm a parcel delivery. What is a safe and legally careful response?',
      law: 'Criminal Code of the Republic of Kazakhstan, Articles 24(3) and 190',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000226',
      guidanceSourceUrl: 'https://www.gov.kz/org/prokuror/press/news/details/1146237?lang=ru',
      options: Object.freeze([
        'Share the code because a delivery worker is entitled to verify it.',
        'Do not share the code; end the call and contact the organization yourself through an official channel. Any criminal classification depends on intent and the specific acts.',
        'Ignore the caller but forward the code to a friend for checking.',
        'There can never be any legal issue unless money has already been taken.'
      ]),
      explanation: 'A one-time code should not be disclosed to a caller. Article 190 defines fraud in terms of taking property or acquiring a right to property by deception or abuse of trust. Under Article 24(3), an attempt requires direct intent and conduct directly aimed at committing an offence. A request for a code, by itself, does not automatically establish criminal liability; classification depends on the intent and conduct shown by the facts. End a suspicious call and contact the organization independently through an official channel. The Prosecutor General’s office warns that state bodies and banks do not request one-time SMS codes. This is a learning scenario, not individual legal advice.'
    }),
    'lc-7': Object.freeze({
      sourceFingerprint: '9346c5aa',
      title: 'A personal loan without a receipt',
      desc: 'A person lent a friend 500,000 tenge without getting a receipt. They have a bank transfer record, but the borrower has not repaid the money. What evidence may the lender submit in court?',
      law: 'Civil Code of the Republic of Kazakhstan (Special Part), Article 716; General Part, Articles 152 and 153',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K990000409_',
      options: Object.freeze([
        'It is impossible to apply to court without a receipt.',
        'The claim can be proved only through oral witness testimony.',
        'The lender may apply to court and submit written evidence, including the transfer and messages; the court will assess the legal basis of the claim and whether the evidence is sufficient.',
        'The lender must report a theft to the police.'
      ]),
      explanation: 'Article 152 requires written form for transactions exceeding 100 monthly calculation indices; Article 716 allows a borrower’s receipt or another document confirming transfer to evidence the loan and its written form. Article 153 restricts witness testimony when the required written form was not observed, while allowing written and other evidence. A bank transfer may show that money was sent but may not, by itself, prove that it was a loan. The court assesses the evidence as a whole and the legal basis of the claim. This is a learning scenario, not individual legal advice.'
    }),
    'lc-8': Object.freeze({
      sourceFingerprint: '566db8ce',
      title: 'Early termination of a fixed-term apartment lease',
      desc: 'Students signed a one-year lease. Three months later, the landlord tells them to leave the next day because a relative is arriving. The lease contains no such term. May the landlord end the tenancy this way?',
      law: 'Law of the Republic of Kazakhstan On Housing Relations, Article 24; Civil Code (Special Part), Article 556',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/Z970000094_',
      options: Object.freeze([
        'Yes. The owner can make tenants leave within one day at any time.',
        'A relative’s visit alone is not a ground to end a fixed-term lease early; the landlord must follow the grounds and procedure provided by law or the contract.',
        'The landlord may call the police to remove the tenants’ belongings immediately.',
        'The students must pay a fine and leave.'
      ]),
      explanation: 'Article 24 of the Law On Housing Relations provides that a fixed-term dwelling lease ends when its term expires or a stated contractual event occurs; early termination at the landlord’s request is allowed on statutory or contractual grounds and under the applicable procedure. Article 556 of the Civil Code provides for early termination by a court at a party’s request in cases established by law, other legal acts, or the contract. A relative’s visit alone is not such a ground. If tenants do not leave, eviction is pursued through court. This is a learning scenario, not individual legal advice.'
    }),
    'lc-9': Object.freeze({
      sourceFingerprint: 'c16c467b',
      title: 'Noise during quiet hours',
      desc: 'On a weekday at 11:30 p.m., a neighbor is playing loud music and carrying out renovation work. When do quiet-hour restrictions begin in Kazakhstan?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Article 437',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000235',
      options: Object.freeze([
        'From 10:00 p.m. until 9:00 a.m. on weekdays.',
        'From midnight until 6:00 a.m.',
        'Noise is prohibited only on weekends.',
        'A fine may be imposed only after 1:00 a.m.'
      ]),
      explanation: 'Article 437 restricts noisy work in or outside a dwelling that interferes with normal rest and is not urgently necessary from 10:00 p.m. to 9:00 a.m. It sets a separate schedule for entertainment venues in residential buildings and areas: 10:00 p.m. to 9:00 a.m. on weekdays, and 11:00 p.m. to 10:00 a.m. on weekends and public holidays. Therefore, the restriction for apartment noise on a weekday begins at 10:00 p.m. This is a learning scenario, not individual legal advice.'
    }),
    'lc-10': Object.freeze({
      sourceFingerprint: '3cf5be74',
      title: 'Your rights when an administrative-offence protocol is drawn up',
      desc: 'A police officer is drawing up a protocol about an administrative offence. The person disagrees with the facts written in it. What should they do?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Articles 744 and 803',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000235',
      options: Object.freeze([
        'Tear up the protocol.',
        'Write the objections in the protocol, sign to confirm it was reviewed, and obtain a copy.',
        'Never sign; the case will automatically be closed.',
        'Take the officer’s identification card.'
      ]),
      explanation: 'Articles 744 and 803 provide rights that include reviewing case materials, giving explanations and remarks, using a defence counsel, and receiving a copy of the protocol. A person who disagrees may write objections in the protocol and sign to confirm they reviewed it; signing does not mean admitting guilt. Refusing to sign does not automatically close the case. The person may state the reasons for refusing. This is a learning scenario, not individual legal advice.'
    }),
    'lc-11': Object.freeze({
      sourceFingerprint: '63accbf7',
      title: 'Age of criminal responsibility in Kazakhstan',
      desc: 'As a general rule, from what age does criminal liability begin in Kazakhstan, and what is the exception for certain serious offences?',
      law: 'Criminal Code of the Republic of Kazakhstan, Article 15',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000226',
      options: Object.freeze([
        'The general rule is age 16; liability from age 14 applies only to the offences expressly listed in the law.',
        'All offences carry criminal liability only from age 21.',
        'Criminal liability for every offence begins at age 12.',
        'Criminal liability applies only after the person turns 18.'
      ]),
      explanation: 'Article 15 sets the general minimum age at 16 when the criminal offence is committed. A person aged 14 is liable only for the offences expressly listed in that Article; for some offences, only specified parts apply (for example, theft under Parts 2–4 of Article 188). The general age-16 rule applies to other offences and parts. This is a learning scenario, not individual legal advice.'
    }),
    'lc-12': Object.freeze({
      sourceFingerprint: 'c30f8836',
      title: 'Necessary defence against an armed attack',
      desc: 'A person is attacked by an armed robber and injures the attacker while defending themselves. Is the injury automatically a criminal offence?',
      law: 'Criminal Code of the Republic of Kazakhstan, Article 32',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000226',
      options: Object.freeze([
        'Yes. Any injury to an attacker is always a criminal offence.',
        'No. Injury is not automatically a criminal offence; the circumstances of necessary defence and the attack must be assessed.',
        'A person may defend themselves only after receiving police permission.',
        'The defender is always imprisoned.'
      ]),
      explanation: 'Article 32 provides that harm caused to an assailant in necessary defence is not a criminal offence when the limits of defence are not exceeded. Exceeding those limits means a clear mismatch between the defence and the nature and danger of the attack. The Article also identifies situations such as an attack on life, an armed or life-threatening attack, and violent entry into a dwelling where exceeding the limits is not recognized. The outcome depends on the facts and applicable statutory conditions. This is a learning scenario, not individual legal advice.'
    }),
    'lc-13': Object.freeze({
      sourceFingerprint: 'ed5f0d60',
      title: 'Detention without a court decision',
      desc: 'How does Kazakhstan’s 2026 Constitution define the limit on detention without a court decision, and what general periods does the Criminal Procedure Code provide?',
      law: 'Constitution of the Republic of Kazakhstan, Article 18; Criminal Procedure Code, Article 131',
      sourceUrl: 'https://adilet.zan.kz/rus/docs/K1400000231',
      options: Object.freeze([
        'The Constitution refers to periods set by law; the general limit is 48 hours, 24 hours for minors, and up to 72 hours in statutory exceptions.',
        'Up to seven days in every case.',
        'Up to 30 days without a court decision.',
        'There is no time limit.'
      ]),
      explanation: 'Article 18 of the 2026 Constitution refers detention without a court decision to periods set by law; detention in custody requires a court decision and may be appealed. Under Article 131 of the Criminal Procedure Code, the general limit is 48 hours, or 24 hours for a minor; up to 72 hours is allowed only in the listed statutory exceptions. The Constitution does not set a universal, standalone 72-hour period. The English text is an informational translation; the authoritative Kazakh and Russian texts control. This is a learning scenario, not individual legal advice.'
    }),
    'lc-14': Object.freeze({
      sourceFingerprint: '8e39c990',
      title: 'Presumption of innocence',
      desc: 'At what point may a person be considered guilty of a criminal offence under Kazakhstan’s Constitution?',
      law: 'Constitution of the Republic of Kazakhstan, Article 19',
      sourceUrl: 'https://adilet.zan.kz/rus/docs/K2600000000',
      options: Object.freeze([
        'As soon as the police detain the person.',
        'Only after a court conviction enters into legal force.',
        'After the media report an accusation.',
        'As soon as an investigator brings a charge.'
      ]),
      explanation: 'Article 19 of the Constitution adopted in 2026 provides that a person is presumed innocent of a criminal offence until guilt is established by a court conviction that has entered into legal force. The English text is an informational translation; the authoritative Kazakh and Russian texts control. This is a learning scenario, not individual legal advice.'
    }),
    'lc-15': Object.freeze({
      sourceFingerprint: 'c204fefe',
      title: 'Ownership in Roman law and Kazakhstan’s Civil Code',
      desc: 'Which three powers does Article 188 of Kazakhstan’s Civil Code expressly give an owner?',
      law: 'Civil Code of the Republic of Kazakhstan (General Part), Article 188; comparative Roman-law context',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K940001000_',
      historicalSourceUrl: 'https://www.fd.unl.pt/Anexos/Investigacao/7877.pdf#page=55',
      options: Object.freeze([
        'Possess, use, and dispose of property belonging to them.',
        'Buy, store, and give away any property.',
        'Rent, mortgage, and destroy property.',
        'Register property, pay tax, and insure it.'
      ]),
      explanation: 'Article 188 states that an owner may possess, use, and dispose of their property. Some Roman-law teaching describes ownership through usus, fructus, and abusus; these are comparative concepts and are not the wording of Article 188. The two formulations should not be presented as identical. This is a learning scenario, not individual legal advice.'
    }),
    'lc-16': Object.freeze({
      sourceFingerprint: '45646fdc',
      title: 'Ulpian’s definition of public and private law',
      desc: 'According to Ulpian’s definition in Digest 1.1.1.2, what distinguishes public law from private law?',
      law: 'Justinian’s Digest, Book 1, Title 1, fragment 2 (Ulpian)',
      historicalSourceUrl: 'https://la.wikisource.org/wiki/Digesta/Liber_I',
      options: Object.freeze([
        'Public law concerns the status of the Roman state, while private law concerns the benefit of individuals.',
        'Public law applies only to foreigners.',
        'Private law governs only criminal penalties.',
        'There is no distinction between the two.'
      ]),
      explanation: 'In Digest 1.1.1.2, Ulpian describes public law as relating to the status of the Roman state and private law as relating to the benefit of individuals. This is a historical Roman definition; it should not automatically be treated as the test for classifying branches of law in modern legal systems. The English text is an informational translation. This is a learning scenario, not individual legal advice.'
    }),
    'v51-user-1': Object.freeze({
      sourceFingerprint: 'cb54907a',
      title: 'Transfer of a horse owned by someone else',
      desc: 'Mark sold Lucius a horse, received payment, and delivered it, but Mark was only a temporary holder. Did Lucius become the owner?',
      law: 'Roman law: nemo plus iuris',
      options: Object.freeze([
        'No. Horses could not be privately owned.',
        'Yes. A contract automatically transfers ownership.',
        'Yes. The item was received and paid for.',
        'No. Mark could not transfer more rights than he had.'
      ]),
      explanation: 'The case illustrates the Roman-law principle commonly expressed as nemo plus iuris: a transferor could not convey more rights than they held. This is a historical teaching summary and requires expert review of the source and context.'
    }),
    'v51-user-2': Object.freeze({
      sourceFingerprint: 'a0ed30f1',
      title: 'Loss of a ring',
      desc: 'Titius lent Gaius a gold ring for temporary use. Gaius lost it through carelessness. Must he compensate for the loss?',
      law: 'Roman law: commodatum',
      options: Object.freeze([
        'No. The owner always bears the risk.',
        'No. The agreement was gratuitous.',
        'Yes. The borrower is liable when at fault.',
        'Yes, but only if intent is proved.'
      ]),
      explanation: 'The case concerns commodatum, a gratuitous loan for use. The supplied answer treats the borrower as liable for negligent loss. This is a historical teaching summary, not a statement of current law; expert review is needed.'
    }),
    'v51-user-3': Object.freeze({
      sourceFingerprint: 'be53d344',
      title: 'An oral loan',
      desc: 'Publius received 100 denarii from Sextius and refuses to return them, saying there was no written agreement. How should the situation be assessed?',
      law: 'Roman law: mutuum',
      options: Object.freeze([
        'Repayment is required only if there is a written agreement.',
        'The agreement is invalid without a written form.',
        'The loan is formed when the money is transferred.',
        'The agreement is valid only if there are witnesses.'
      ]),
      explanation: 'The case concerns mutuum, a Roman real contract involving transfer of money or other fungible things and an obligation to return an equivalent. The supplied answer focuses on delivery. This is a historical teaching summary; expert review is needed.'
    }),
    'v51-user-4': Object.freeze({
      sourceFingerprint: 'c05368ca',
      title: 'The buyer’s action',
      desc: 'Two Roman citizens entered into a contract for the sale of an enslaved person. The seller received the money but refused to deliver. Which action applies?',
      law: 'Roman law: actio empti',
      options: Object.freeze([
        'Actio empti — the buyer’s action.',
        'Actio furti — an action for theft.',
        'Actio negatoria — an action denying a servitude.',
        'Actio iniuriarum — an action for insult or injury.'
      ]),
      explanation: 'The supplied answer identifies actio empti, the buyer’s action arising from a sale. The scenario reflects historical Roman law and its treatment of slavery; it is not current law and requires expert review.'
    }),
    'v51-user-5': Object.freeze({
      sourceFingerprint: '467a239c',
      title: 'Noise disturbance',
      desc: 'At 11:30 p.m. in an apartment building, Asanov B. plays loud music and refuses to turn it down after being asked. Neighbours contact the police. How should the situation be handled?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Article 437',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000235',
      options: Object.freeze([
        'Establish the circumstances, document the incident, and prepare the required records if there are legal grounds under Article 437.',
        'Apply Criminal Code Article 434.',
        'There is no violation under Civil Code Article 188.',
        'Action is possible only if every resident files a complaint under Article 10.'
      ]),
      explanation: 'This translation follows the supplied answer, which points to Article 437 of the Code on Administrative Offences. The authority must establish the facts and apply the current law and procedure. This learning scenario needs expert review and is not individual legal advice.'
    }),
    'v51-user-6': Object.freeze({
      sourceFingerprint: '7b8d7a1f',
      title: 'Petty hooliganism',
      desc: 'In a park, Bekenov R. uses obscene language, offensively bothers passers-by, and ignores warnings. The police establish his identity. How should the conduct be classified?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Article 434',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000235',
      options: Object.freeze([
        'Article 434 of the Code on Administrative Offences — petty hooliganism.',
        'Always criminal hooliganism under Criminal Code Article 293.',
        'Administrative Code Article 188 — violation of property rights.',
        'Freedom of opinion excludes liability.'
      ]),
      explanation: 'The supplied answer points to Article 434 of the Code on Administrative Offences. Classification depends on the established facts and the current statutory wording; expert review is needed. This is not individual legal advice.'
    }),
    'v51-user-7': Object.freeze({
      sourceFingerprint: '483b880c',
      title: 'Rights of a person taken to the police',
      desc: 'Dautov B. is taken to a police station on suspicion of an administrative offence. He is not told the reasons and is denied a defender until the proceedings end. Is this lawful?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Article 744',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000235',
      options: Object.freeze([
        'Yes. Article 785 allows the reasons not to be explained.',
        'No. Article 10 lets an officer set the detention period at their discretion.',
        'No. Article 744 provides procedural rights, including knowing the accusation, giving explanations, having a defender, and filing motions.',
        'Yes. Article 786 excludes the right to a defender.'
      ]),
      explanation: 'The supplied answer refers to procedural rights under Article 744. The exact rights and any limits depend on the person’s procedural status and current law. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-8': Object.freeze({
      sourceFingerprint: '12007288',
      title: 'Appealing a decision',
      desc: 'Yermekova A. receives a fine. The authority does not examine her evidence or explanations, and an officer says the decision is final. Can she appeal the decision?',
      law: 'Code of the Republic of Kazakhstan on Administrative Offences, Article 826-1',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1400000235',
      options: Object.freeze([
        'Yes, under Article 826-1, following the applicable procedure and time limits.',
        'Yes, but only with the written consent of an official under Article 785.',
        'No. Decisions are final under Article 829-1.',
        'No. Under Article 744, only a defender may appeal.'
      ]),
      explanation: 'The supplied answer identifies an appeal under Article 826-1. Check the current version of the Code for who may appeal, the procedure, and the time limit. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-9': Object.freeze({
      sourceFingerprint: '41921342',
      title: 'Failure to perform a sale contract',
      desc: 'Aliyev A. sold Bekenov B. a phone for 250,000 tenge. After receiving payment, Aliyev refused to deliver it because the market price had changed. Is this lawful?',
      law: 'Civil Code of the Republic of Kazakhstan (Special Part), Article 406',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K990000409_',
      options: Object.freeze([
        'The buyer cannot demand the goods under Article 7 of the Civil Code.',
        'The seller must transfer the goods under Article 406 of the Civil Code.',
        'The seller may withhold the goods under Article 188 of the Civil Code.',
        'The seller may unilaterally change the terms under Article 380 of the Civil Code.'
      ]),
      explanation: 'Article 406 defines the seller’s undertaking to transfer the goods and the buyer’s undertaking to accept and pay for them. The available remedies depend on the contract and facts; check the current Code. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-10': Object.freeze({
      sourceFingerprint: '8f4ff0f9',
      title: 'Protection of ownership',
      desc: 'Kasenov A. owns an apartment. While he is away, a neighbour enters without permission, puts belongings inside, and refuses to leave. How may the owner protect his rights?',
      law: 'Civil Code of the Republic of Kazakhstan (General Part), Articles 188 and 264',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K940001000_',
      options: Object.freeze([
        'Under Article 188, an owner may possess, use, and dispose of property and seek removal of violations.',
        'Under Article 380, the neighbour decides how the apartment may be used.',
        'Under Article 2, anyone may restrict another person’s ownership.',
        'Under Article 235, anyone may use another person’s property.'
      ]),
      explanation: 'The case refers to the owner’s rights under Article 188 and a claim to remove violations under Article 264. The available remedy depends on the facts and applicable procedure. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-11': Object.freeze({
      sourceFingerprint: 'c321e5c8',
      title: 'Compensation for harm after a road crash',
      desc: 'Serikov K. violates traffic rules and collides with Dalabayev A.’s car. The damage is assessed at 800,000 tenge. Serikov refuses to pay. May a duty to compensate arise?',
      law: 'Civil Code of the Republic of Kazakhstan (Special Part), Article 917',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K990000409_',
      options: Object.freeze([
        'No. A written contract under Article 380 is required.',
        'No. The owner must pay for repairs under Article 188.',
        'Yes, but only 10% under Article 406.',
        'Yes. Article 917 provides for full compensation for harm, subject to the statutory grounds for liability.'
      ]),
      explanation: 'Article 917 sets a general rule on compensation for harm, subject to the statutory grounds and exceptions. Liability and amount depend on the facts and applicable provisions. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-12': Object.freeze({
      sourceFingerprint: '1076a9de',
      title: 'Probation period',
      desc: 'Amigo LLP hires Serikov A. as an HR specialist and sets a five-month probation period. Is this term lawful?',
      law: 'Labour Code of the Republic of Kazakhstan, Article 36',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1500000414',
      options: Object.freeze([
        'Yes. Article 36 allows six months for everyone.',
        'No. Article 36(2) sets a three-month maximum, with exceptions for certain senior positions.',
        'Yes. The parties are unrestricted under Article 28.',
        'Yes. The employer sets the terms under Article 33.'
      ]),
      explanation: 'The supplied answer applies the general three-month limit in Article 36(2), subject to listed exceptions. Check the current Code and the role involved. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-13': Object.freeze({
      sourceFingerprint: '31b58d17',
      title: 'Annual paid leave',
      desc: 'After 12 months at Bolashak LLP, Aliyeva A. requests 24 calendar days of paid leave. The employer refuses because there are not enough staff. What rights does the employee have?',
      law: 'Labour Code of the Republic of Kazakhstan, Articles 88 and 92',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1500000414',
      options: Object.freeze([
        'Article 88 provides for annual paid leave of at least 24 calendar days.',
        'Under Article 23, the employer may refuse leave entirely.',
        'Article 24 of the Constitution grants rest only to civil servants.',
        'Under Article 92, leave is entirely at the employer’s discretion.'
      ]),
      explanation: 'The supplied answer refers to the minimum duration in Article 88 and the leave schedule rules in Article 92. The timing and procedure depend on the current Code and the agreed schedule. This learning case needs expert review and is not individual legal advice.'
    }),
    'v51-user-14': Object.freeze({
      sourceFingerprint: 'de291890',
      title: 'Delayed wages',
      desc: 'Shcherbinin M. works at Zhana LLP. Wages are 15 calendar days late because the employer says it has no money. The employee demands the outstanding wages and compensation. Which rule applies?',
      law: 'Labour Code of the Republic of Kazakhstan, Article 113',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1500000414',
      options: Object.freeze([
        'Under Article 28, the employer may change payment dates unilaterally.',
        'Article 113 requires wages to be paid at least monthly and provides for the debt and a late-payment penalty.',
        'Article 24 of the Constitution excuses payment when the employer has no money.',
        'Article 36 permits delays because of financial difficulties.'
      ]),
      explanation: 'The supplied answer points to Article 113 on wage payment and late-payment liability. Verify the current statutory calculation and payment dates. This learning case needs expert review and is not individual legal advice.'
    }),
    'v5-1-1': Object.freeze({
      sourceFingerprint: '42da092e',
      title: 'Overtime pay — First step',
      desc: 'An employee regularly stays after a shift at a manager’s request. What is the most appropriate action?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Clarify the basis and record of overtime, and request a calculation.',
        'Assume the dispute is automatically resolved.',
        'Destroy the documents.',
        'Ignore the circumstances.'
      ]),
      explanation: 'Clarify the basis and record of overtime, and request a calculation. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-1-2': Object.freeze({
      sourceFingerprint: '898ae9ab',
      title: 'Overtime pay — Evidence',
      desc: 'An employee regularly stays after a shift at a manager’s request. Which materials would primarily help establish the facts?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Anonymous rumours.',
        'Time sheets and messages about shifts.',
        'Unrelated advertising materials.',
        'Unsupported assumptions.'
      ]),
      explanation: 'Time sheets and messages about shifts. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-1-3': Object.freeze({
      sourceFingerprint: '752af7b0',
      title: 'Overtime pay — Objection',
      desc: 'An employee regularly stays after a shift at a manager’s request. The other party disputes the facts. How should the objection be assessed?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Always believe the first party.',
        'Refuse to check the facts.',
        'Compare both parties’ positions with the records: time sheets and messages about shifts.',
        'Treat silence as an admission.'
      ]),
      explanation: 'Compare both parties’ positions with the records: time sheets and messages about shifts. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-1-4': Object.freeze({
      sourceFingerprint: '3601fa30',
      title: 'Overtime pay — Legal assessment',
      desc: 'An employee regularly stays after a shift at a manager’s request. How should a legal assessment be prepared when the facts are incomplete?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Apply any familiar article.',
        'Choose a rule by its title without reading it.',
        'Guarantee the outcome in advance.',
        'Clarify the facts, applicable rules, and exceptions.'
      ]),
      explanation: 'Clarify the facts, applicable rules, and exceptions. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-1-5': Object.freeze({
      sourceFingerprint: 'b3a35a6c',
      title: 'Overtime pay — Procedure',
      desc: 'An employee regularly stays after a shift at a manager’s request. What should be checked before seeking a remedy?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'The authority’s jurisdiction, time limits, and required documents.',
        'Only the authority’s popularity.',
        'Only the opinions of acquaintances.',
        'Nothing; time limits are always the same.'
      ]),
      explanation: 'Check the authority’s jurisdiction, time limits, and required documents. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-1-6': Object.freeze({
      sourceFingerprint: 'a207fc31',
      title: 'Overtime pay — Comprehensive analysis',
      desc: 'An employee regularly stays after a shift at a manager’s request. Conflicting documents and a new participant have emerged. How should the analysis be structured?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assess only the latest document.',
        'Identify the participants, timeline, evidence, and possible remedies.',
        'Ignore the new participant.',
        'Replace analysis with a personal opinion.'
      ]),
      explanation: 'Identify the participants, timeline, evidence, and possible remedies. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-2-1': Object.freeze({
      sourceFingerprint: '4dd019fc',
      title: 'Workplace safety — First step',
      desc: 'Faulty equipment is found at a workplace. What is the most appropriate action?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assume the dispute is automatically resolved.',
        'Report the hazard and find out how to work safely.',
        'Destroy the documents.',
        'Ignore the circumstances.'
      ]),
      explanation: 'Report the hazard and find out how to work safely. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-2-2': Object.freeze({
      sourceFingerprint: '98f128f3',
      title: 'Workplace safety — Evidence',
      desc: 'Faulty equipment is found at a workplace. Which materials would primarily help establish the facts?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Anonymous rumours.',
        'Unrelated advertising materials.',
        'An inspection report and messages to the manager.',
        'Unsupported assumptions.'
      ]),
      explanation: 'An inspection report and messages to the manager. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-2-3': Object.freeze({
      sourceFingerprint: 'b3617afc',
      title: 'Workplace safety — Objection',
      desc: 'Faulty equipment is found at a workplace. The other party disputes the facts. How should the objection be assessed?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Always believe the first party.',
        'Refuse to check the facts.',
        'Treat silence as an admission.',
        'Compare both parties’ positions with the records: the inspection report and messages to the manager.'
      ]),
      explanation: 'Compare both parties’ positions with the records: the inspection report and messages to the manager. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-2-4': Object.freeze({
      sourceFingerprint: '44dc424e',
      title: 'Workplace safety — Legal assessment',
      desc: 'Faulty equipment is found at a workplace. How should a legal assessment be prepared when the facts are incomplete?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Clarify the facts, applicable rules, and exceptions.',
        'Apply any familiar article.',
        'Choose a rule by its title without reading it.',
        'Guarantee the outcome in advance.'
      ]),
      explanation: 'Clarify the facts, applicable rules, and exceptions. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-2-5': Object.freeze({
      sourceFingerprint: 'f498f2c2',
      title: 'Workplace safety — Procedure',
      desc: 'Faulty equipment is found at a workplace. What should be checked before seeking a remedy?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Only the authority’s popularity.',
        'The authority’s jurisdiction, time limits, and required documents.',
        'Only the opinions of acquaintances.',
        'Nothing; time limits are always the same.'
      ]),
      explanation: 'Check the authority’s jurisdiction, time limits, and required documents. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-2-6': Object.freeze({
      sourceFingerprint: '0f678d15',
      title: 'Workplace safety — Comprehensive analysis',
      desc: 'Faulty equipment is found at a workplace. Conflicting documents and a new participant have emerged. How should the analysis be structured?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assess only the latest document.',
        'Ignore the new participant.',
        'Identify the participants, timeline, evidence, and possible remedies.',
        'Replace analysis with a personal opinion.'
      ]),
      explanation: 'Identify the participants, timeline, evidence, and possible remedies. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-3-1': Object.freeze({
      sourceFingerprint: 'fc435ed1',
      title: 'Loan agreement — First step',
      desc: 'An acquaintance denies receiving money transferred to their account. What is the most appropriate action?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assume the dispute is automatically resolved.',
        'Destroy the documents.',
        'Establish the reason for the transfer and the repayment terms.',
        'Ignore the circumstances.'
      ]),
      explanation: 'Establish the reason for the transfer and the repayment terms. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-3-2': Object.freeze({
      sourceFingerprint: 'cb15a16c',
      title: 'Loan agreement — Evidence',
      desc: 'An acquaintance denies receiving money transferred to their account. Which materials would primarily help establish the facts?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Anonymous rumours.',
        'Unrelated advertising materials.',
        'Unsupported assumptions.',
        'A receipt, bank statement, and messages.'
      ]),
      explanation: 'A receipt, bank statement, and messages. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-3-3': Object.freeze({
      sourceFingerprint: 'f7b6fc89',
      title: 'Loan agreement — Objection',
      desc: 'An acquaintance denies receiving transferred money. The other party disputes the facts. How should the objection be assessed?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Compare both parties’ positions with the records: the receipt, bank statement, and messages.',
        'Always believe the first party.',
        'Refuse to check the facts.',
        'Treat silence as an admission.'
      ]),
      explanation: 'Compare both parties’ positions with the records: the receipt, bank statement, and messages. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-3-4': Object.freeze({
      sourceFingerprint: 'b827206b',
      title: 'Loan agreement — Legal assessment',
      desc: 'An acquaintance denies receiving transferred money. How should a legal assessment be prepared when the facts are incomplete?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Apply any familiar article.',
        'Clarify the facts, applicable rules, and exceptions.',
        'Choose a rule by its title without reading it.',
        'Guarantee the outcome in advance.'
      ]),
      explanation: 'Clarify the facts, applicable rules, and exceptions. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-3-5': Object.freeze({
      sourceFingerprint: 'b423d49b',
      title: 'Loan agreement — Procedure',
      desc: 'An acquaintance denies receiving transferred money. What should be checked before seeking a remedy?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Only the authority’s popularity.',
        'Only the opinions of acquaintances.',
        'The authority’s jurisdiction, time limits, and required documents.',
        'Nothing; time limits are always the same.'
      ]),
      explanation: 'Check the authority’s jurisdiction, time limits, and required documents. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-3-6': Object.freeze({
      sourceFingerprint: '81c2f730',
      title: 'Loan agreement — Comprehensive analysis',
      desc: 'An acquaintance denies receiving transferred money. Conflicting documents and a new participant have emerged. How should the analysis be structured?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assess only the latest document.',
        'Ignore the new participant.',
        'Replace analysis with a personal opinion.',
        'Identify the participants, timeline, evidence, and possible remedies.'
      ]),
      explanation: 'Identify the participants, timeline, evidence, and possible remedies. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-4-1': Object.freeze({
      sourceFingerprint: 'bb0466bb',
      title: 'Residential lease — First step',
      desc: 'A landlord withholds the security deposit after a tenant moves out. What is the most appropriate action?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assume the dispute is automatically resolved.',
        'Destroy the documents.',
        'Ignore the circumstances.',
        'Compare the lease terms with the evidence of damage.'
      ]),
      explanation: 'Compare the lease terms with the evidence of damage. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-4-2': Object.freeze({
      sourceFingerprint: '6f6448cc',
      title: 'Residential lease — Evidence',
      desc: 'A landlord withholds the security deposit after a tenant moves out. Which materials would primarily help establish the facts?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'The lease and handover report.',
        'Anonymous rumours.',
        'Unrelated advertising materials.',
        'Unsupported assumptions.'
      ]),
      explanation: 'The lease and handover report. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-4-3': Object.freeze({
      sourceFingerprint: 'c33ec409',
      title: 'Residential lease — Objection',
      desc: 'A landlord withholds the security deposit after a tenant moves out. The other party disputes the facts. How should the objection be assessed?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Always believe the first party.',
        'Compare both parties’ positions with the records: the lease and handover report.',
        'Refuse to check the facts.',
        'Treat silence as an admission.'
      ]),
      explanation: 'Compare both parties’ positions with the records: the lease and handover report. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-4-4': Object.freeze({
      sourceFingerprint: '7bdabead',
      title: 'Residential lease — Legal assessment',
      desc: 'A landlord withholds the security deposit after a tenant moves out. How should a legal assessment be prepared when the facts are incomplete?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Apply any familiar article.',
        'Choose a rule by its title without reading it.',
        'Clarify the facts, applicable rules, and exceptions.',
        'Guarantee the outcome in advance.'
      ]),
      explanation: 'Clarify the facts, applicable rules, and exceptions. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-4-5': Object.freeze({
      sourceFingerprint: 'c1360ff7',
      title: 'Residential lease — Procedure',
      desc: 'A landlord withholds the security deposit after a tenant moves out. What should be checked before seeking a remedy?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Only the authority’s popularity.',
        'Only the opinions of acquaintances.',
        'Nothing; time limits are always the same.',
        'The authority’s jurisdiction, time limits, and required documents.'
      ]),
      explanation: 'Check the authority’s jurisdiction, time limits, and required documents. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-4-6': Object.freeze({
      sourceFingerprint: 'd00f4d0a',
      title: 'Residential lease — Comprehensive analysis',
      desc: 'A landlord withholds the security deposit after a tenant moves out. Conflicting documents and a new participant have emerged. How should the analysis be structured?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Identify the participants, timeline, evidence, and possible remedies.',
        'Assess only the latest document.',
        'Ignore the new participant.',
        'Replace analysis with a personal opinion.'
      ]),
      explanation: 'Identify the participants, timeline, evidence, and possible remedies. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-5-1': Object.freeze({
      sourceFingerprint: '63dc4790',
      title: 'Defective product — First step',
      desc: 'A hidden defect is discovered in an electronic device after purchase. What is the most appropriate action?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Document the defect and send a claim to the seller.',
        'Assume the dispute is automatically resolved.',
        'Destroy the documents.',
        'Ignore the circumstances.'
      ]),
      explanation: 'Document the defect and send a claim to the seller. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-5-2': Object.freeze({
      sourceFingerprint: '3eb2e4b3',
      title: 'Defective product — Evidence',
      desc: 'A hidden defect is discovered in an electronic device after purchase. Which materials would primarily help establish the facts?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Anonymous rumours.',
        'The receipt, photographs, and a diagnostic report.',
        'Unrelated advertising materials.',
        'Unsupported assumptions.'
      ]),
      explanation: 'The receipt, photographs, and a diagnostic report. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-5-3': Object.freeze({
      sourceFingerprint: '4236d328',
      title: 'Defective product — Objection',
      desc: 'A hidden defect is discovered in an electronic device after purchase. The other party disputes the facts. How should the objection be assessed?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Always believe the first party.',
        'Refuse to check the facts.',
        'Compare both parties’ positions with the records: the receipt, photographs, and diagnostic report.',
        'Treat silence as an admission.'
      ]),
      explanation: 'Compare both parties’ positions with the records: the receipt, photographs, and diagnostic report. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-5-4': Object.freeze({
      sourceFingerprint: '366ed9c8',
      title: 'Defective product — Legal assessment',
      desc: 'A hidden defect is discovered in an electronic device after purchase. How should a legal assessment be prepared when the facts are incomplete?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Apply any familiar article.',
        'Choose a rule by its title without reading it.',
        'Guarantee the outcome in advance.',
        'Clarify the facts, applicable rules, and exceptions.'
      ]),
      explanation: 'Clarify the facts, applicable rules, and exceptions. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-5-5': Object.freeze({
      sourceFingerprint: 'c9416cb4',
      title: 'Defective product — Procedure',
      desc: 'A hidden defect is discovered in an electronic device after purchase. What should be checked before seeking a remedy?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'The authority’s jurisdiction, time limits, and required documents.',
        'Only the authority’s popularity.',
        'Only the opinions of acquaintances.',
        'Nothing; time limits are always the same.'
      ]),
      explanation: 'Check the authority’s jurisdiction, time limits, and required documents. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-5-6': Object.freeze({
      sourceFingerprint: '49c530f7',
      title: 'Defective product — Comprehensive analysis',
      desc: 'A hidden defect is discovered in an electronic device after purchase. Conflicting documents and a new participant have emerged. How should the analysis be structured?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assess only the latest document.',
        'Identify the participants, timeline, evidence, and possible remedies.',
        'Ignore the new participant.',
        'Replace analysis with a personal opinion.'
      ]),
      explanation: 'Identify the participants, timeline, evidence, and possible remedies. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-6-1': Object.freeze({
      sourceFingerprint: '6cb3568d',
      title: 'Paid service — First step',
      desc: 'A service provider has not completed a paid service by the agreed deadline. What is the most appropriate action?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assume the dispute is automatically resolved.',
        'Review the contract and make a substantiated claim.',
        'Destroy the documents.',
        'Ignore the circumstances.'
      ]),
      explanation: 'Review the contract and make a substantiated claim. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-6-2': Object.freeze({
      sourceFingerprint: '342512c2',
      title: 'Paid service — Evidence',
      desc: 'A service provider has not completed a paid service by the agreed deadline. Which materials would primarily help establish the facts?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Anonymous rumours.',
        'Unrelated advertising materials.',
        'The contract, payment record, and messages.',
        'Unsupported assumptions.'
      ]),
      explanation: 'The contract, payment record, and messages. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-6-3': Object.freeze({
      sourceFingerprint: '0764aab9',
      title: 'Paid service — Objection',
      desc: 'A service provider has not completed a paid service by the agreed deadline. The other party disputes the facts. How should the objection be assessed?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Always believe the first party.',
        'Refuse to check the facts.',
        'Treat silence as an admission.',
        'Compare both parties’ positions with the records: the contract, payment record, and messages.'
      ]),
      explanation: 'Compare both parties’ positions with the records: the contract, payment record, and messages. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-6-4': Object.freeze({
      sourceFingerprint: '477c02b3',
      title: 'Paid service — Legal assessment',
      desc: 'A service provider has not completed a paid service by the agreed deadline. How should a legal assessment be prepared when the facts are incomplete?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Clarify the facts, applicable rules, and exceptions.',
        'Apply any familiar article.',
        'Choose a rule by its title without reading it.',
        'Guarantee the outcome in advance.'
      ]),
      explanation: 'Clarify the facts, applicable rules, and exceptions. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-6-5': Object.freeze({
      sourceFingerprint: '8567c2f5',
      title: 'Paid service — Procedure',
      desc: 'A service provider has not completed a paid service by the agreed deadline. What should be checked before seeking a remedy?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Only the authority’s popularity.',
        'The authority’s jurisdiction, time limits, and required documents.',
        'Only the opinions of acquaintances.',
        'Nothing; time limits are always the same.'
      ]),
      explanation: 'Check the authority’s jurisdiction, time limits, and required documents. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-6-6': Object.freeze({
      sourceFingerprint: '3c5c177a',
      title: 'Paid service — Comprehensive analysis',
      desc: 'A service provider has not completed a paid service by the agreed deadline. Conflicting documents and a new participant have emerged. How should the analysis be structured?',
      law: 'Educational material — verify current law',
      options: Object.freeze([
        'Assess only the latest document.',
        'Ignore the new participant.',
        'Identify the participants, timeline, evidence, and possible remedies.',
        'Replace analysis with a personal opinion.'
      ]),
      explanation: 'Identify the participants, timeline, evidence, and possible remedies. The source case does not identify a specific statutory article. Verify the current law and exceptions. This general learning scenario is not individual legal advice.'
    }),
    'v5-7-1': Object.freeze({
      sourceFingerprint: '86174b13',
      title: "Personal data — First step",
      desc: "A service publishes a participant’s contact details without a clear basis. What is the most reasonable action?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Request the processing basis and ask for unlawful disclosure to stop","Ignore the circumstances"]),
      explanation: "Request the processing basis and ask for unlawful disclosure to stop. In this scenario, request the processing basis and ask for unlawful disclosure to stop. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-7-2': Object.freeze({
      sourceFingerprint: '54fd762e',
      title: "Personal data — Evidence",
      desc: "A service publishes a participant’s contact details without a clear basis. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","Unsupported assumptions","A screenshot of the publication and the consent terms"]),
      explanation: "A screenshot of the publication and the consent terms. In this scenario, a screenshot of the publication and the consent terms. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-7-3': Object.freeze({
      sourceFingerprint: 'c68fc2d9',
      title: "Personal data — Objection",
      desc: "A service publishes a participant’s contact details without a clear basis. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Compare the parties’ positions with the documents: the publication screenshot and consent terms","Always believe the first party","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the publication screenshot and consent terms. In this scenario, compare the parties’ positions with the documents: the publication screenshot and consent terms The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-7-4': Object.freeze({
      sourceFingerprint: 'fda40e5b',
      title: "Personal data — Legal classification",
      desc: "A service publishes a participant’s contact details without a clear basis. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Apply any familiar statute","Clarify the facts, applicable rules, and exceptions","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-7-5': Object.freeze({
      sourceFingerprint: 'f3daf4bf',
      title: "Personal data — Procedure",
      desc: "A service publishes a participant’s contact details without a clear basis. What should be checked before seeking protection?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","The authority’s competence, deadlines, and required documents","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-7-6': Object.freeze({
      sourceFingerprint: 'f4f4f5b0',
      title: "Personal data — Comprehensive analysis",
      desc: "A service publishes a participant’s contact details without a clear basis. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion","Identify the participants, timeline, evidence, and possible remedies"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-8-1': Object.freeze({
      sourceFingerprint: '6737c730',
      title: "Electronic transaction — First step",
      desc: "A buyer disputes an order placed through their account. What is the most reasonable action?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances","Check the order confirmation and the circumstances of account access"]),
      explanation: "Check the order confirmation and the circumstances of account access. In this scenario, check the order confirmation and the circumstances of account access. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-8-2': Object.freeze({
      sourceFingerprint: 'd80a03f3',
      title: "Electronic transaction — Evidence",
      desc: "A buyer disputes an order placed through their account. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Notifications, order history, and payment history","Anonymous rumors","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "Notifications, order history, and payment history. In this scenario, notifications, order history, and payment history. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-8-3': Object.freeze({
      sourceFingerprint: '4c8c27ba',
      title: "Electronic transaction — Objection",
      desc: "A buyer disputes an order placed through their account. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Always believe the first party","Compare the parties’ positions with the documents: notifications, order history, and payment history","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: notifications, order history, and payment history. In this scenario, compare the parties’ positions with the documents: notifications, order history, and payment history The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-8-4': Object.freeze({
      sourceFingerprint: 'a9f0d75c',
      title: "Electronic transaction — Legal classification",
      desc: "A buyer disputes an order placed through their account. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Clarify the facts, applicable rules, and exceptions","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-8-5': Object.freeze({
      sourceFingerprint: 'f49cff5e',
      title: "Electronic transaction — Procedure",
      desc: "A buyer disputes an order placed through their account. What should be checked before seeking protection?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same","The authority’s competence, deadlines, and required documents"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-8-6': Object.freeze({
      sourceFingerprint: '23e4046d',
      title: "Electronic transaction — Comprehensive analysis",
      desc: "A buyer disputes an order placed through their account. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Identify the participants, timeline, evidence, and possible remedies","Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-9-1': Object.freeze({
      sourceFingerprint: '8201e1e8',
      title: "Administrative decision — First step",
      desc: "A person receives a decision from a public authority that refuses a request without clear reasons. What is the most reasonable action?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Request written reasons and check the available appeal procedure","Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances"]),
      explanation: "Request written reasons and check the available appeal procedure. In this scenario, request written reasons and check the available appeal procedure. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-9-2': Object.freeze({
      sourceFingerprint: 'cdad2f81',
      title: "Administrative decision — Evidence",
      desc: "A person receives a decision from a public authority that refuses a request without clear reasons. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Anonymous rumors","The decision text and proof of when it was received","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "The decision text and proof of when it was received. In this scenario, the decision text and proof of when it was received. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-9-3': Object.freeze({
      sourceFingerprint: 'd8c31434',
      title: "Administrative decision — Objection",
      desc: "A person receives a decision from a public authority that refuses a request without clear reasons. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Always believe the first party","Stop checking the evidence","Compare the parties’ positions with the documents: the decision text and proof of receipt","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the decision text and proof of receipt. In this scenario, compare the parties’ positions with the documents: the decision text and proof of receipt The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-9-4': Object.freeze({
      sourceFingerprint: '98c0a51c',
      title: "Administrative decision — Legal classification",
      desc: "A person receives a decision from a public authority that refuses a request without clear reasons. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Guarantee the outcome in advance","Clarify the facts, applicable rules, and exceptions"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-9-5': Object.freeze({
      sourceFingerprint: '27b740e2',
      title: "Administrative decision — Procedure",
      desc: "A person receives a decision from a public authority that refuses a request without clear reasons. What should be checked before seeking protection?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["The authority’s competence, deadlines, and required documents","Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-9-6': Object.freeze({
      sourceFingerprint: '9c7d0c33',
      title: "Administrative decision — Comprehensive analysis",
      desc: "A person receives a decision from a public authority that refuses a request without clear reasons. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Assess only the latest document","Identify the participants, timeline, evidence, and possible remedies","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-10-1': Object.freeze({
      sourceFingerprint: 'cef64f55',
      title: "Presumption of innocence — First step",
      desc: "A person is under investigation, but a court has not established guilt. What is the most reasonable action?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Treat the dispute as automatically resolved","Distinguish an allegation or suspicion from guilt established by a court","Destroy the documents","Ignore the circumstances"]),
      explanation: "Distinguish an allegation or suspicion from guilt established by a court. In this scenario, distinguish an allegation or suspicion from guilt established by a court. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-10-2': Object.freeze({
      sourceFingerprint: '778d8c9a',
      title: "Presumption of innocence — Evidence",
      desc: "A person is under investigation, but a court has not established guilt. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","Procedural records and court decisions","Unsupported assumptions"]),
      explanation: "Procedural records and court decisions. In this scenario, procedural records and court decisions. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-10-3': Object.freeze({
      sourceFingerprint: '65758b9f',
      title: "Presumption of innocence — Objection",
      desc: "A person is under investigation, but a court has not established guilt. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Always believe the first party","Stop checking the evidence","Treat silence as an admission","Compare the parties’ positions with the documents: procedural records and court decisions"]),
      explanation: "Compare the parties’ positions with the documents: procedural records and court decisions. In this scenario, compare the parties’ positions with the documents: procedural records and court decisions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-10-4': Object.freeze({
      sourceFingerprint: '22fa2ff7',
      title: "Presumption of innocence — Legal classification",
      desc: "A person is under investigation, but a court has not established guilt. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Clarify the facts, applicable rules, and exceptions","Apply any familiar statute","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-10-5': Object.freeze({
      sourceFingerprint: '24e98a6b',
      title: "Presumption of innocence — Procedure",
      desc: "A person is under investigation, but a court has not established guilt. What should be checked before seeking protection?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Only how well-known the authority is","The authority’s competence, deadlines, and required documents","Only what acquaintances think","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-10-6': Object.freeze({
      sourceFingerprint: '396b49b4',
      title: "Presumption of innocence — Comprehensive analysis",
      desc: "A person is under investigation, but a court has not established guilt. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Identify the participants, timeline, evidence, and possible remedies","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-11-1': Object.freeze({
      sourceFingerprint: '13074fad',
      title: "Equality — First step",
      desc: "An organization sets different access conditions without explaining the criteria. What is the most reasonable action?",
      law: "Educational material — verify current law",
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Check whether the criteria are objective and whether the distinction has a legal basis","Ignore the circumstances"]),
      explanation: "Check whether the criteria are objective and whether the distinction has a legal basis. In this scenario, check whether the criteria are objective and whether the distinction has a legal basis. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-11-2': Object.freeze({
      sourceFingerprint: '16d85fe8',
      title: "Equality — Evidence",
      desc: "An organization sets different access conditions without explaining the criteria. Which materials would help establish the facts first?",
      law: "Educational material — verify current law",
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","Unsupported assumptions","The access rules and written refusal"]),
      explanation: "The access rules and written refusal. In this scenario, the access rules and written refusal. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-11-3': Object.freeze({
      sourceFingerprint: 'd95a0581',
      title: "Equality — Objection",
      desc: "An organization sets different access conditions without explaining the criteria. The other party denies the facts. How should that objection be assessed?",
      law: "Educational material — verify current law",
      options: Object.freeze(["Compare the parties’ positions with the documents: the access rules and written refusal","Always believe the first party","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the access rules and written refusal. In this scenario, compare the parties’ positions with the documents: the access rules and written refusal The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-11-4': Object.freeze({
      sourceFingerprint: '2b5864c9',
      title: "Equality — Legal classification",
      desc: "An organization sets different access conditions without explaining the criteria. How should a legal assessment be prepared when facts are incomplete?",
      law: "Educational material — verify current law",
      options: Object.freeze(["Apply any familiar statute","Clarify the facts, applicable rules, and exceptions","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-11-5': Object.freeze({
      sourceFingerprint: 'ac27575f',
      title: "Equality — Procedure",
      desc: "An organization sets different access conditions without explaining the criteria. What should be checked before seeking protection?",
      law: "Educational material — verify current law",
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","The authority’s competence, deadlines, and required documents","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-11-6': Object.freeze({
      sourceFingerprint: '052db77c',
      title: "Equality — Comprehensive analysis",
      desc: "An organization sets different access conditions without explaining the criteria. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: "Educational material — verify current law",
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion","Identify the participants, timeline, evidence, and possible remedies"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-12-1': Object.freeze({
      sourceFingerprint: 'c3121c72',
      title: "Possession and ownership — First step",
      desc: "In a Roman law learning scenario, an item is held by a custodian but belongs to someone else. What is the most reasonable action?",
      law: "Historical Roman law — educational material, not current Kazakhstan law",
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances","Distinguish factual possession from the right of ownership"]),
      explanation: "Distinguish factual possession from the right of ownership. In this scenario, distinguish factual possession from the right of ownership. This example concerns historical Roman law, not current Kazakhstan law; it is not advice about a present-day dispute."
    }),
    'v5-12-2': Object.freeze({
      sourceFingerprint: 'ae92276b',
      title: "Possession and ownership — Evidence",
      desc: "In a Roman law learning scenario, an item is held by a custodian but belongs to someone else. Which materials would help establish the facts first?",
      law: "Historical Roman law — educational material, not current Kazakhstan law",
      options: Object.freeze(["The terms under which the item was transferred in the learning scenario","Anonymous rumors","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "The terms under which the item was transferred in the learning scenario. In this scenario, the terms under which the item was transferred in the learning scenario. This example concerns historical Roman law, not current Kazakhstan law; it is not advice about a present-day dispute."
    }),
    'v5-12-3': Object.freeze({
      sourceFingerprint: '303eaf96',
      title: "Possession and ownership — Objection",
      desc: "In a Roman law learning scenario, an item is held by a custodian but belongs to someone else. The other party denies the facts. How should that objection be assessed?",
      law: "Historical Roman law — educational material, not current Kazakhstan law",
      options: Object.freeze(["Always believe the first party","Compare the parties’ positions with the documents: the terms of transfer in the learning scenario","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the terms of transfer in the learning scenario. In this scenario, compare the parties’ positions with the documents: the terms of transfer in the learning scenario This example concerns historical Roman law, not current Kazakhstan law; it is not advice about a present-day dispute."
    }),
    'v5-12-4': Object.freeze({
      sourceFingerprint: 'ddc11994',
      title: "Possession and ownership — Legal classification",
      desc: "In a Roman law learning scenario, an item is held by a custodian but belongs to someone else. How should a legal assessment be prepared when facts are incomplete?",
      law: "Historical Roman law — educational material, not current Kazakhstan law",
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Clarify the facts, applicable rules, and exceptions","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions This example concerns historical Roman law, not current Kazakhstan law; it is not advice about a present-day dispute."
    }),
    'v5-12-5': Object.freeze({
      sourceFingerprint: 'c932dec2',
      title: "Possession and ownership — Procedure",
      desc: "In a Roman law learning scenario, an item is held by a custodian but belongs to someone else. What should be checked before seeking protection?",
      law: "Historical Roman law — educational material, not current Kazakhstan law",
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same","Check the authority’s competence, deadlines, and required documents"]),
      explanation: "Check the authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents This example concerns historical Roman law, not current Kazakhstan law; it is not advice about a present-day dispute."
    }),
    'v5-12-6': Object.freeze({
      sourceFingerprint: '985bdaaf',
      title: "Possession and ownership — Comprehensive analysis",
      desc: "In a Roman law learning scenario, an item is held by a custodian but belongs to someone else. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: "Historical Roman law — educational material, not current Kazakhstan law",
      options: Object.freeze(["Identify the participants, timeline, evidence, and possible remedies","Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies This example concerns historical Roman law, not current Kazakhstan law; it is not advice about a present-day dispute.",
    }),
    'v5-13-1': Object.freeze({
      sourceFingerprint: 'a09d1b14',
      title: "Child’s best interests — First step",
      desc: "Parents disagree about contact arrangements for their child after separation. What is the most reasonable action?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Consider the child’s best interests and the lawful process for resolving the dispute","Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances"]),
      explanation: "Consider the child’s best interests and the lawful process for resolving the dispute. In this scenario, consider the child’s best interests and the lawful process for resolving the dispute. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-13-2': Object.freeze({
      sourceFingerprint: 'ed37a29f',
      title: "Child’s best interests — Evidence",
      desc: "Parents disagree about contact arrangements for their child after separation. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Anonymous rumors","Information about living conditions and the parents’ agreements","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "Information about living conditions and the parents’ agreements. In this scenario, information about living conditions and the parents’ agreements. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-13-3': Object.freeze({
      sourceFingerprint: '56657ad4',
      title: "Child’s best interests — Objection",
      desc: "Parents disagree about contact arrangements for their child after separation. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Always believe the first party","Stop checking the evidence","Compare the parties’ positions with the documents: information about living conditions and the parents’ agreements","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: information about living conditions and the parents’ agreements. In this scenario, compare the parties’ positions with the documents: information about living conditions and the parents’ agreements The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-13-4': Object.freeze({
      sourceFingerprint: 'd4e0a4c6',
      title: "Child’s best interests — Legal classification",
      desc: "Parents disagree about contact arrangements for their child after separation. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Guarantee the outcome in advance","Clarify the facts, applicable rules, and exceptions"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-13-5': Object.freeze({
      sourceFingerprint: '60909606',
      title: "Child’s best interests — Procedure",
      desc: "Parents disagree about contact arrangements for their child after separation. What should be checked before seeking protection?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["The authority’s competence, deadlines, and required documents","Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-13-6': Object.freeze({
      sourceFingerprint: 'f8433ae1',
      title: "Child’s best interests — Comprehensive analysis",
      desc: "Parents disagree about contact arrangements for their child after separation. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Assess only the latest document","Identify the participants, timeline, evidence, and possible remedies","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-14-1': Object.freeze({
      sourceFingerprint: '02102eaa',
      title: "Land boundaries — First step",
      desc: "Neighbors disagree about the location of a fence. What is the most reasonable action?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Treat the dispute as automatically resolved","Compare the documents with official information about the boundary","Destroy the documents","Ignore the circumstances"]),
      explanation: "Compare the documents with official information about the boundary. In this scenario, compare the documents with official information about the boundary. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-14-2': Object.freeze({
      sourceFingerprint: 'eb51cf81',
      title: "Land boundaries — Evidence",
      desc: "Neighbors disagree about the location of a fence. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","Cadastral records and survey results","Unsupported assumptions"]),
      explanation: "Cadastral records and survey results. In this scenario, cadastral records and survey results. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-14-3': Object.freeze({
      sourceFingerprint: 'e9f30868',
      title: "Land boundaries — Objection",
      desc: "Neighbors disagree about the location of a fence. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Always believe the first party","Stop checking the evidence","Treat silence as an admission","Compare the parties’ positions with the documents: cadastral records and survey results"]),
      explanation: "Compare the parties’ positions with the documents: cadastral records and survey results. In this scenario, compare the parties’ positions with the documents: cadastral records and survey results The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-14-4': Object.freeze({
      sourceFingerprint: '3d58cc36',
      title: "Land boundaries — Legal classification",
      desc: "Neighbors disagree about the location of a fence. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Clarify the facts, applicable rules, and exceptions","Apply any familiar statute","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-14-5': Object.freeze({
      sourceFingerprint: '98f3853c',
      title: "Land boundaries — Procedure",
      desc: "Neighbors disagree about the location of a fence. What should be checked before seeking protection?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Only how well-known the authority is","The authority’s competence, deadlines, and required documents","Only what acquaintances think","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."
    }),
    'v5-14-6': Object.freeze({
      sourceFingerprint: '3c01275b',
      title: "Land boundaries — Comprehensive analysis",
      desc: "Neighbors disagree about the location of a fence. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law',
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Identify the participants, timeline, evidence, and possible remedies","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. This general learning scenario is not individual legal advice."

    }),
    'v5-15-1': Object.freeze({
      sourceFingerprint: '36719ef3',
      title: "Environmental incident — First step",
      desc: "Residents notice an unknown liquid being discharged near a body of water. What is the most reasonable action?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Record the circumstances from a safe distance and contact the competent authority","Ignore the circumstances"]),
      explanation: "Record the circumstances from a safe distance and contact the competent authority. In this scenario, record the circumstances from a safe distance and contact the competent authority. The source case does not identify a specific statutory article. Do not touch the unknown substance. This is a general safety and learning scenario, not individual legal advice."
    }),
    'v5-15-2': Object.freeze({
      sourceFingerprint: '59782486',
      title: "Environmental incident — Evidence",
      desc: "Residents notice an unknown liquid being discharged near a body of water. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","Unsupported assumptions","A photograph taken from a safe distance and information about the location"]),
      explanation: "A photograph taken from a safe distance and information about the location. In this scenario, a photograph taken from a safe distance and information about the location. The source case does not identify a specific statutory article. Do not touch the unknown substance. This is a general safety and learning scenario, not individual legal advice."
    }),
    'v5-15-3': Object.freeze({
      sourceFingerprint: 'e5b6a995',
      title: "Environmental incident — Objection",
      desc: "Residents notice an unknown liquid being discharged near a body of water. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Compare the parties’ positions with the documents: a safe-distance photograph and location details","Always believe the first party","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: a safe-distance photograph and location details. In this scenario, compare the parties’ positions with the documents: a safe-distance photograph and location details The source case does not identify a specific statutory article. Do not touch the unknown substance. This is a general safety and learning scenario, not individual legal advice."
    }),
    'v5-15-4': Object.freeze({
      sourceFingerprint: '429713ab',
      title: "Environmental incident — Legal classification",
      desc: "Residents notice an unknown liquid being discharged near a body of water. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Apply any familiar statute","Clarify the facts, applicable rules, and exceptions","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Do not touch the unknown substance. This is a general safety and learning scenario, not individual legal advice."
    }),
    'v5-15-5': Object.freeze({
      sourceFingerprint: '45a05a2b',
      title: "Environmental incident — Procedure",
      desc: "Residents notice an unknown liquid being discharged near a body of water. What should be checked before seeking protection?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","The authority’s competence, deadlines, and required documents","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Do not touch the unknown substance. This is a general safety and learning scenario, not individual legal advice."
    }),
    'v5-15-6': Object.freeze({
      sourceFingerprint: 'b599b3b0',
      title: "Environmental incident — Comprehensive analysis",
      desc: "Residents notice an unknown liquid being discharged near a body of water. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion","Identify the participants, timeline, evidence, and possible remedies"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Do not touch the unknown substance. This is a general safety and learning scenario, not individual legal advice."
    }),
    'v5-16-1': Object.freeze({
      sourceFingerprint: '9586a042',
      title: "Tax notice — First step",
      desc: "A business owner receives a notice about a discrepancy in a filing. What is the most reasonable action?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances","Reconcile the calculations and check the current procedure for responding to the notice"]),
      explanation: "Reconcile the calculations and check the current procedure for responding to the notice. In this scenario, reconcile the calculations and check the current procedure for responding to the notice. The source case does not identify a specific statutory article. Tax rules and response deadlines can change. Verify the current procedure with an official source. This general learning scenario is not individual tax advice."
    }),
    'v5-16-2': Object.freeze({
      sourceFingerprint: '8d3639d5',
      title: "Tax notice — Evidence",
      desc: "A business owner receives a notice about a discrepancy in a filing. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["The tax return, the notice, and payment records","Anonymous rumors","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "The tax return, the notice, and payment records. In this scenario, the tax return, the notice, and payment records. The source case does not identify a specific statutory article. Tax rules and response deadlines can change. Verify the current procedure with an official source. This general learning scenario is not individual tax advice."
    }),
    'v5-16-3': Object.freeze({
      sourceFingerprint: 'd75d69c2',
      title: "Tax notice — Objection",
      desc: "A business owner receives a notice about a discrepancy in a filing. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Always believe the first party","Compare the parties’ positions with the documents: the tax return, notice, and payment records","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the tax return, notice, and payment records. In this scenario, compare the parties’ positions with the documents: the tax return, notice, and payment records The source case does not identify a specific statutory article. Tax rules and response deadlines can change. Verify the current procedure with an official source. This general learning scenario is not individual tax advice."
    }),
    'v5-16-4': Object.freeze({
      sourceFingerprint: '7d54244e',
      title: "Tax notice — Legal classification",
      desc: "A business owner receives a notice about a discrepancy in a filing. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Clarify the facts, applicable rules, and exceptions","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Tax rules and response deadlines can change. Verify the current procedure with an official source. This general learning scenario is not individual tax advice."
    }),
    'v5-16-5': Object.freeze({
      sourceFingerprint: '6eb1dddc',
      title: "Tax notice — Procedure",
      desc: "A business owner receives a notice about a discrepancy in a filing. What should be checked before seeking protection?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same","Check the authority’s competence, deadlines, and required documents"]),
      explanation: "Check the authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Tax rules and response deadlines can change. Verify the current procedure with an official source. This general learning scenario is not individual tax advice."
    }),
    'v5-16-6': Object.freeze({
      sourceFingerprint: '79bf3a03',
      title: "Tax notice — Comprehensive analysis",
      desc: "A business owner receives a notice about a discrepancy in a filing. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Identify the participants, timeline, evidence, and possible remedies","Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Tax rules and response deadlines can change. Verify the current procedure with an official source. This general learning scenario is not individual tax advice."
    }),
    'v5-17-1': Object.freeze({
      sourceFingerprint: '639b60eb',
      title: "Evidence in civil proceedings — First step",
      desc: "A party to a civil dispute relies on an oral agreement. What is the most reasonable action?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Assess whether the available evidence is relevant and admissible under the applicable procedure","Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances"]),
      explanation: "Assess whether the available evidence is relevant and admissible under the applicable procedure. In this scenario, assess whether the available evidence is relevant and admissible under the applicable procedure. The source case does not identify a specific statutory article. Rules on oral agreements and evidence vary by claim and procedure; verify the current rules. This general learning scenario is not individual legal advice."
    }),
    'v5-17-2': Object.freeze({
      sourceFingerprint: 'ce7398a2',
      title: "Evidence in civil proceedings — Evidence",
      desc: "A party to a civil dispute relies on an oral agreement. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Anonymous rumors","Correspondence and records showing performance of obligations","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "Correspondence and records showing performance of obligations. In this scenario, correspondence and records showing performance of obligations. The source case does not identify a specific statutory article. Rules on oral agreements and evidence vary by claim and procedure; verify the current rules. This general learning scenario is not individual legal advice."
    }),
    'v5-17-3': Object.freeze({
      sourceFingerprint: '1860d383',
      title: "Evidence in civil proceedings — Objection",
      desc: "A party to a civil dispute relies on an oral agreement. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Always believe the first party","Stop checking the evidence","Compare the parties’ positions with the documents: correspondence and records of performance","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: correspondence and records of performance. In this scenario, compare the parties’ positions with the documents: correspondence and records of performance The source case does not identify a specific statutory article. Rules on oral agreements and evidence vary by claim and procedure; verify the current rules. This general learning scenario is not individual legal advice."
    }),
    'v5-17-4': Object.freeze({
      sourceFingerprint: 'd86a3cd9',
      title: "Evidence in civil proceedings — Legal classification",
      desc: "A party to a civil dispute relies on an oral agreement. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Guarantee the outcome in advance","Clarify the facts, applicable rules, and exceptions"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Rules on oral agreements and evidence vary by claim and procedure; verify the current rules. This general learning scenario is not individual legal advice."
    }),
    'v5-17-5': Object.freeze({
      sourceFingerprint: 'e16bbceb',
      title: "Evidence in civil proceedings — Procedure",
      desc: "A party to a civil dispute relies on an oral agreement. What should be checked before seeking protection?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["The authority’s competence, deadlines, and required documents","Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Rules on oral agreements and evidence vary by claim and procedure; verify the current rules. This general learning scenario is not individual legal advice."
    }),
    'v5-17-6': Object.freeze({
      sourceFingerprint: 'df649c34',
      title: "Evidence in civil proceedings — Comprehensive analysis",
      desc: "A party to a civil dispute relies on an oral agreement. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Assess only the latest document","Identify the participants, timeline, evidence, and possible remedies","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Rules on oral agreements and evidence vary by claim and procedure; verify the current rules. This general learning scenario is not individual legal advice."
    }),
    'v5-18-1': Object.freeze({
      sourceFingerprint: '1d2c8eec',
      title: "Cross-border contract — First step",
      desc: "Companies from different countries disagree about performance of a contract. What is the most reasonable action?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Treat the dispute as automatically resolved","Identify the governing law and the competent forum under the contract and applicable rules","Destroy the documents","Ignore the circumstances"]),
      explanation: "Identify the governing law and the competent forum under the contract and applicable rules. In this scenario, identify the governing law and the competent forum under the contract and applicable rules. The source case does not identify a specific statutory article. Cross-border disputes can depend on the governing law, forum, and treaty or contract terms. Verify the applicable rules with a qualified source. This general learning scenario is not individual legal advice."
    }),
    'v5-18-2': Object.freeze({
      sourceFingerprint: '1788f997',
      title: "Cross-border contract — Evidence",
      desc: "Companies from different countries disagree about performance of a contract. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","The contract and its dispute-resolution clause","Unsupported assumptions"]),
      explanation: "The contract and its dispute-resolution clause. In this scenario, the contract and its dispute-resolution clause. The source case does not identify a specific statutory article. Cross-border disputes can depend on the governing law, forum, and treaty or contract terms. Verify the applicable rules with a qualified source. This general learning scenario is not individual legal advice."
    }),
    'v5-18-3': Object.freeze({
      sourceFingerprint: 'bf9dd300',
      title: "Cross-border contract — Objection",
      desc: "Companies from different countries disagree about performance of a contract. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Always believe the first party","Stop checking the evidence","Treat silence as an admission","Compare the parties’ positions with the documents: the contract and dispute-resolution clause"]),
      explanation: "Compare the parties’ positions with the documents: the contract and dispute-resolution clause. In this scenario, compare the parties’ positions with the documents: the contract and dispute-resolution clause The source case does not identify a specific statutory article. Cross-border disputes can depend on the governing law, forum, and treaty or contract terms. Verify the applicable rules with a qualified source. This general learning scenario is not individual legal advice."
    }),
    'v5-18-4': Object.freeze({
      sourceFingerprint: 'c02a3bda',
      title: "Cross-border contract — Legal classification",
      desc: "Companies from different countries disagree about performance of a contract. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Clarify the facts, applicable rules, and exceptions","Apply any familiar statute","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Cross-border disputes can depend on the governing law, forum, and treaty or contract terms. Verify the applicable rules with a qualified source. This general learning scenario is not individual legal advice."
    }),
    'v5-18-5': Object.freeze({
      sourceFingerprint: '1eeabf1a',
      title: "Cross-border contract — Procedure",
      desc: "Companies from different countries disagree about performance of a contract. What should be checked before seeking protection?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Only how well-known the authority is","The authority’s competence, deadlines, and required documents","Only what acquaintances think","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Cross-border disputes can depend on the governing law, forum, and treaty or contract terms. Verify the applicable rules with a qualified source. This general learning scenario is not individual legal advice."
    }),
    'v5-18-6': Object.freeze({
      sourceFingerprint: 'bd4acd8f',
      title: "Cross-border contract — Comprehensive analysis",
      desc: "Companies from different countries disagree about performance of a contract. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law and procedure',
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Identify the participants, timeline, evidence, and possible remedies","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Cross-border disputes can depend on the governing law, forum, and treaty or contract terms. Verify the applicable rules with a qualified source. This general learning scenario is not individual legal advice."
    }),
    'v5-19-1': Object.freeze({
      sourceFingerprint: '9d85324e',
      title: "Copyright — First step",
      desc: "A learning resource has been published by a third party without naming its author. What is the most reasonable action?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Check authorship, permission, and the applicable terms of use","Ignore the circumstances"]),
      explanation: "Check authorship, permission, and the applicable terms of use. In this scenario, check authorship, permission, and the applicable terms of use. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. Attribution alone does not establish whether a use is authorized; verify ownership, any licence, exceptions, and the relevant procedure. This general learning scenario is not individual legal advice."
    }),
    'v5-19-2': Object.freeze({
      sourceFingerprint: 'd012d22b',
      title: "Copyright — Evidence",
      desc: "A learning resource has been published by a third party without naming its author. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Anonymous rumors","Unrelated promotional materials","Unsupported assumptions","The original file and publication details"]),
      explanation: "The original file and publication details. In this scenario, the original file and publication details. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. Attribution alone does not establish whether a use is authorized; verify ownership, any licence, exceptions, and the relevant procedure. This general learning scenario is not individual legal advice."
    }),
    'v5-19-3': Object.freeze({
      sourceFingerprint: '449f2176',
      title: "Copyright — Objection",
      desc: "A learning resource has been published by a third party without naming its author. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Compare the parties’ positions with the documents: the original file and publication details","Always believe the first party","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the original file and publication details. In this scenario, compare the parties’ positions with the documents: the original file and publication details The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. Attribution alone does not establish whether a use is authorized; verify ownership, any licence, exceptions, and the relevant procedure. This general learning scenario is not individual legal advice."
    }),
    'v5-19-4': Object.freeze({
      sourceFingerprint: '43554c54',
      title: "Copyright — Legal classification",
      desc: "A learning resource has been published by a third party without naming its author. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Apply any familiar statute","Clarify the facts, applicable rules, and exceptions","Choose a rule by its title without reading it","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. Attribution alone does not establish whether a use is authorized; verify ownership, any licence, exceptions, and the relevant procedure. This general learning scenario is not individual legal advice."
    }),
    'v5-19-5': Object.freeze({
      sourceFingerprint: '488bddcc',
      title: "Copyright — Procedure",
      desc: "A learning resource has been published by a third party without naming its author. What should be checked before seeking protection?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","The authority’s competence, deadlines, and required documents","Nothing; deadlines are always the same"]),
      explanation: "The authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. Attribution alone does not establish whether a use is authorized; verify ownership, any licence, exceptions, and the relevant procedure. This general learning scenario is not individual legal advice."
    }),
    'v5-19-6': Object.freeze({
      sourceFingerprint: '2946dc0d',
      title: "Copyright — Comprehensive analysis",
      desc: "A learning resource has been published by a third party without naming its author. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion","Identify the participants, timeline, evidence, and possible remedies"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. Attribution alone does not establish whether a use is authorized; verify ownership, any licence, exceptions, and the relevant procedure. This general learning scenario is not individual legal advice."
    }),
    'v5-20-1': Object.freeze({
      sourceFingerprint: 'e549662f',
      title: "Representative authority — First step",
      desc: "An employee signs a contract on behalf of a company, and their authority is disputed. What is the most reasonable action?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Treat the dispute as automatically resolved","Destroy the documents","Ignore the circumstances","Check the representative’s authority and the circumstances in which the contract was made"]),
      explanation: "Check the representative’s authority and the circumstances in which the contract was made. In this scenario, check the representative’s authority and the circumstances in which the contract was made. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. A job title alone does not establish authority to bind an organization; check the relevant documents and applicable rules. This general learning scenario is not individual legal advice."
    }),
    'v5-20-2': Object.freeze({
      sourceFingerprint: 'ca676660',
      title: "Representative authority — Evidence",
      desc: "An employee signs a contract on behalf of a company, and their authority is disputed. Which materials would help establish the facts first?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["The power of attorney and the contract","Anonymous rumors","Unrelated promotional materials","Unsupported assumptions"]),
      explanation: "The power of attorney and the contract. In this scenario, the power of attorney and the contract. The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. A job title alone does not establish authority to bind an organization; check the relevant documents and applicable rules. This general learning scenario is not individual legal advice."
    }),
    'v5-20-3': Object.freeze({
      sourceFingerprint: 'e1bceaad',
      title: "Representative authority — Objection",
      desc: "An employee signs a contract on behalf of a company, and their authority is disputed. The other party denies the facts. How should that objection be assessed?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Always believe the first party","Compare the parties’ positions with the documents: the power of attorney and the contract","Stop checking the evidence","Treat silence as an admission"]),
      explanation: "Compare the parties’ positions with the documents: the power of attorney and the contract. In this scenario, compare the parties’ positions with the documents: the power of attorney and the contract The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. A job title alone does not establish authority to bind an organization; check the relevant documents and applicable rules. This general learning scenario is not individual legal advice."
    }),
    'v5-20-4': Object.freeze({
      sourceFingerprint: 'dfe884e3',
      title: "Representative authority — Legal classification",
      desc: "An employee signs a contract on behalf of a company, and their authority is disputed. How should a legal assessment be prepared when facts are incomplete?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Apply any familiar statute","Choose a rule by its title without reading it","Clarify the facts, applicable rules, and exceptions","Guarantee the outcome in advance"]),
      explanation: "Clarify the facts, applicable rules, and exceptions. In this scenario, clarify the facts, applicable rules, and exceptions The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. A job title alone does not establish authority to bind an organization; check the relevant documents and applicable rules. This general learning scenario is not individual legal advice."
    }),
    'v5-20-5': Object.freeze({
      sourceFingerprint: '39b705fb',
      title: "Representative authority — Procedure",
      desc: "An employee signs a contract on behalf of a company, and their authority is disputed. What should be checked before seeking protection?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Only how well-known the authority is","Only what acquaintances think","Nothing; deadlines are always the same","Check the authority’s competence, deadlines, and required documents"]),
      explanation: "Check the authority’s competence, deadlines, and required documents. In this scenario, check the authority’s competence, deadlines, and required documents The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. A job title alone does not establish authority to bind an organization; check the relevant documents and applicable rules. This general learning scenario is not individual legal advice."
    }),
    'v5-20-6': Object.freeze({
      sourceFingerprint: 'd70f6d32',
      title: "Representative authority — Comprehensive analysis",
      desc: "An employee signs a contract on behalf of a company, and their authority is disputed. Conflicting documents and a new participant have emerged. How should the analysis be structured?",
      law: 'Educational material — verify current law and procedures',
      options: Object.freeze(["Identify the participants, timeline, evidence, and possible remedies","Assess only the latest document","Ignore the new participant","Replace analysis with a personal opinion"]),
      explanation: "Identify the participants, timeline, evidence, and possible remedies. In this scenario, identify the participants, timeline, evidence, and possible remedies The source case does not identify a specific statutory article. Verify the current law and any applicable exceptions. A job title alone does not establish authority to bind an organization; check the relevant documents and applicable rules. This general learning scenario is not individual legal advice."
    })
  });

  function fingerprint(item) {
    const source = JSON.stringify({
      law: item.law,
      title: item.title,
      desc: item.desc,
      options: item.options,
      correct: item.correct,
      explanation: item.explanation
    });
    let hash = 2166136261;
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619) >>> 0;
    }
    return hash.toString(16).padStart(8, '0');
  }

  function getVerifiedTranslation(item) {
    if (!item || typeof item.id !== 'string') return null;
    const translation = translations[item.id];
    return translation && translation.sourceFingerprint === fingerprint(item) ? translation : null;
  }

  window.LEGAL_CASE_EN_TRANSLATIONS = translations;
  window.getLegalCaseEnglishTranslation = getVerifiedTranslation;
  window.localizeLegalCaseField = (item, field, language) => {
    const translation = language === 'en' ? getVerifiedTranslation(item) : null;
    if (translation && translation[field] !== undefined) return translation[field];
    const value = item?.[field];
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') return value[language] || value.ru || value.kk || '';
    return value || '';
  };
  window.hasCompleteLegalCaseEnglishTranslation = (item) => {
    const translation = getVerifiedTranslation(item);
    return Boolean(translation
      && ['title', 'desc', 'law', 'explanation'].every((field) => typeof translation[field] === 'string' && translation[field].trim())
      && Array.isArray(translation.options)
      && translation.options.length === (item.options?.ru || []).length
      && translation.options.every((option) => typeof option === 'string' && option.trim()));
  };
})();
