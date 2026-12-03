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
