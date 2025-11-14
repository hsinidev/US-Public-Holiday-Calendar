
import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "url": "https://example.com/",
          "name": "US Public Holiday Calendar",
          "description": "An instant US Federal Holiday calendar calculator."
        },
        {
          "@type": "WebApplication",
          "name": "US Public Holiday Calendar Tool",
          "url": "https://example.com/#calendar-tool",
          "applicationCategory": "ProductivityApplication",
          "operatingSystem": "All"
        },
        {
          "@type": "Article",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://example.com/#article"
          },
          "headline": "The Ultimate Guide to US Federal Holidays: History, Calculation, and Cultural Impact",
          "description": "Explore the complete list of US federal holidays, delve into their history, understand the programming logic behind date calculations, and discover their cultural significance.",
          "author": {
            "@type": "Person",
            "name": "HSINI MOHAMED"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Doodax",
            "logo": {
              "@type": "ImageObject",
              "url": "https://example.com/logo.png"
            }
          },
          "datePublished": "2023-10-27",
          "dateModified": "2023-10-27"
        },
        {
            "@type": "FAQPage",
            "mainEntity": [{
                "@type": "Question",
                "name": "How many federal holidays are there in the USA?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are currently 11 official US federal holidays recognized by the government."
                }
            },{
                "@type": "Question",
                "name": "What is the newest federal holiday?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The newest federal holiday is Juneteenth National Independence Day, which was signed into law on June 17, 2021."
                }
            },{
                "@type": "Question",
                "name": "Do all states observe all federal holidays?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No, not necessarily. While federal holidays apply to federal employees and Washington D.C., individual states can choose which holidays to observe. Most states observe the majority of federal holidays, but there can be variations."
                }
            }]
        }
      ]
    };

  return (
    <article id="article" className="bg-gray-900 bg-opacity-70 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 md:p-12 shadow-lg shadow-purple-500/10 prose prose-invert lg:prose-xl max-w-none">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The Ultimate Guide to US Federal Holidays</h2>
        <p className="text-lg text-gray-400">History, Calculation, and Cultural Impact</p>
      </div>

      <div className={`transition-all duration-700 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[10000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="pt-8">
          {/* Full article content starts here */}
          <div className="p-4 bg-gray-800/50 rounded-lg my-8">
            <h3 className="font-bold text-xl mb-2">Table of Contents</h3>
            <ul className="list-disc pl-5 space-y-1">
                <li><a href="#introduction" className="text-blue-400 hover:underline">Introduction: More Than Just a Day Off</a></li>
                <li><a href="#what-are-federal-holidays" className="text-blue-400 hover:underline">Defining Federal Holidays: The Official List</a></li>
                <li><a href="#holiday-history" className="text-blue-400 hover:underline">The Stories Behind the Holidays: A Deeper Dive</a></li>
                <li><a href="#programming-challenge" className="text-blue-400 hover:underline">The Programmer's Challenge: Calculating 'Floating' Holidays</a></li>
                <li><a href="#federal-vs-state" className="text-blue-400 hover:underline">Federal vs. State Holidays: Understanding the Difference</a></li>
                <li><a href="#holiday-data-table" className="text-blue-400 hover:underline">Data Table: Federal Holidays and Their Rules</a></li>
                <li><a href="#conclusion" className="text-blue-400 hover:underline">Conclusion: The Evolving Calendar of a Nation</a></li>
                <li><a href="#faq" className="text-blue-400 hover:underline">Frequently Asked Questions (FAQ)</a></li>
            </ul>
          </div>

          <section id="introduction">
            <h3>Introduction: More Than Just a Day Off</h3>
            <p>In the rhythm of American life, federal holidays are punctuation marks—pauses that offer moments for reflection, celebration, remembrance, and community. They are more than just welcome breaks from the workweek; they are days woven into the fabric of the nation's identity, each with a unique story and purpose. From celebrating independence to honoring fallen soldiers and civil rights leaders, these 11 designated days provide a shared calendar for a diverse population of over 330 million people. This guide explores the world of US federal holidays, not just as dates on a calendar, but as living history. We will delve into the origins of key holidays, unravel the fascinating logic required to programmatically calculate their dates, and clarify the important distinction between a federal and a state-level observance. Whether you're a history buff, a programmer, or simply curious about the 'why' behind your day off, this comprehensive overview will illuminate the significance of these national moments.</p>
          </section>

          <section id="what-are-federal-holidays">
            <h3>Defining Federal Holidays: The Official List</h3>
            <p>A U.S. federal holiday is a specific date that has been officially recognized by the United States government. On these days, non-essential federal government offices are closed, and federal employees are granted paid time off. While the private sector is not required to observe these holidays, most banks, post offices, and schools close, and many businesses follow suit, giving the days a widespread national significance. The list of federal holidays has evolved over time, reflecting changes in American society and values. The first four were established in 1870, and the most recent, Juneteenth, was added in 2021. Understanding this official list is the first step to appreciating their collective importance.</p>
            <p>The current 11 federal holidays are: New Year's Day, Martin Luther King, Jr.'s Birthday, Washington's Birthday (Presidents' Day), Memorial Day, Juneteenth National Independence Day, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving Day, and Christmas Day.</p>
          </section>
          
          <section id="holiday-history">
            <h3>The Stories Behind the Holidays: A Deeper Dive</h3>
            <p>Each holiday carries a weight of history and meaning. Here’s a look at the origins of five major holidays that represent different facets of the American story.</p>

            <h4>1. Juneteenth National Independence Day (June 19)</h4>
            <p>The nation's newest federal holiday has one of its oldest origin stories. Juneteenth—a portmanteau of "June" and "nineteenth"—commemorates the day in 1865 when Union soldiers, led by Major General Gordon Granger, arrived in Galveston, Texas, bringing the news that the Civil War had ended and that all enslaved people were now free. This announcement came a full two and a half years after President Abraham Lincoln's Emancipation Proclamation had officially outlawed slavery. The delay was due to the minimal Union presence in Texas during the war, which made enforcement of the proclamation difficult. The celebration of June 19th began in Black communities in Texas and slowly spread across the country as a day of celebration, reflection, and education about Black history and freedom. Its designation as a federal holiday in 2021 marked a significant step in recognizing a pivotal moment in American history and acknowledging the long, arduous journey toward freedom and equality.</p>

            <h4>2. Veterans Day (November 11)</h4>
            <p>Veterans Day is a solemn day of gratitude, honoring all who have served in the United States Armed Forces. Its origins lie at the end of World War I. An armistice, or temporary cessation of hostilities, between the Allied nations and Germany went into effect on the eleventh hour of the eleventh day of the eleventh month of 1918. For that reason, November 11th became known as "Armistice Day." In 1938, it was declared a legal holiday dedicated to the cause of world peace. However, after World War II and the Korean War, which required the mobilization of millions more Americans, veterans' service organizations urged Congress to amend the holiday's name. In 1954, President Dwight D. Eisenhower signed legislation changing the name to Veterans Day to honor American veterans of all wars. Unlike Memorial Day, which honors those who died in service, Veterans Day is a tribute to all veterans, living or dead, and acknowledges their patriotism, love of country, and willingness to serve and sacrifice for the common good.</p>
            
            <h4>3. Memorial Day (Last Monday in May)</h4>
            <p>Memorial Day is a day of remembrance for the men and women who died while serving in the U.S. military. Born out of the Civil War, it was originally called "Decoration Day." In the years following the war, spontaneous tributes to fallen soldiers began to spring up in communities across the country. One of the first organized events was by a group of freed slaves in Charleston, South Carolina, in 1865. In 1868, General John A. Logan, leader of an organization for Northern Civil War veterans, called for a nationwide day of remembrance. He declared, "The 30th of May, 1868, is designated for the purpose of strewing with flowers, or otherwise decorating the graves of comrades who died in defense of their country during the late rebellion, and whose bodies now lie in almost every city, village, and hamlet churchyard in the land." The date was chosen because it wasn't the anniversary of any particular battle. After World War I, the day was expanded to honor those who have died in all American wars. It wasn't until 1971 that Memorial Day was declared a national holiday on the last Monday in May by an act of Congress, creating the three-day weekend that now marks the unofficial start of summer.</p>
            
            <h4>4. Labor Day (First Monday in September)</h4>
            <p>Labor Day is a celebration of the American labor movement and the contributions that workers have made to the strength, prosperity, and well-being of the country. The late 19th century was a period of immense industrial growth in the United States, but it was also a time of long hours, low wages, and unsafe working conditions. Labor unions grew more prominent and began organizing strikes and rallies to protest these conditions. The idea of a "workingmen's holiday" caught on, and the first Labor Day parade was held on September 5, 1882, in New York City, as thousands of workers marched from City Hall to Union Square. The idea spread, and by 1894, more than half the states had adopted the holiday. That same year, following the violent Pullman Strike, President Grover Cleveland signed a bill making Labor Day a national holiday in an attempt to repair ties with the labor movement. Today, it is largely seen as the end of summer, but its core purpose remains a tribute to the American worker.</p>
            
            <h4>5. Thanksgiving Day (Fourth Thursday in November)</h4>
            <p>Thanksgiving is steeped in the tradition of the 1621 harvest feast shared by the Pilgrims of Plymouth Colony and the Wampanoag people. However, its path to becoming a national holiday was long and inconsistent. For centuries, individual colonies and states celebrated days of thanksgiving. It was Sarah Josepha Hale, a magazine editor and writer, who launched a 36-year campaign to establish Thanksgiving as a national holiday. She believed it would help unite a nation on the brink of civil war. In 1863, in the midst of the Civil War, President Abraham Lincoln finally proclaimed a national Thanksgiving Day to be held each November. The date was later codified in 1941 by President Franklin D. Roosevelt, who signed a bill making Thanksgiving the fourth Thursday in November. This was done to extend the Christmas shopping season and boost the economy, a practical decision that cemented the date we observe today. It remains a day for gathering with family and friends to express gratitude.</p>
          </section>

          <section id="programming-challenge">
            <h3>The Programmer's Challenge: Calculating 'Floating' Holidays</h3>
            <p>For a software developer, creating a holiday calendar isn't as simple as plugging in a list of dates. While some holidays are fixed (Christmas is always December 25th), many are "floating" holidays, defined by rules like "the third Monday in January." This presents a unique logical puzzle. How do you write code that correctly finds the third Monday of a given month, for any year, past or future?</p>
            <p>The core of the challenge lies in navigating the calendar without a dedicated library like Moment.js or date-fns, relying only on pure JavaScript's native <code>Date</code> object. The typical approach involves a combination of loops and conditional checks. For example, to find the "Nth weekday of a month," a programmer might:</p>
            <ol>
              <li>Set the date to the 1st of the target month and year.</li>
              <li>Check the day of the week for that date (where Sunday=0, Monday=1, etc.).</li>
              <li>Iterate through the days of the month, incrementing a counter each time the target weekday is found.</li>
              <li>When the counter reaches 'N' (e.g., 3 for the third Monday), that date is the holiday.</li>
            </ol>
            <p>Calculating the "last Monday in May" for Memorial Day requires a different trick. A clever algorithm would start at the last day of May (May 31st) and work backward, day by day, until it finds the first Monday it encounters. Furthermore, developers must account for the "weekend rule" for fixed-date holidays. If a holiday like July 4th falls on a Saturday, the federal observance is moved to the preceding Friday. If it falls on a Sunday, it's observed on the following Monday. This requires additional conditional logic to check the day of the week for every fixed holiday and adjust the date accordingly. Building a tool like the one on this page requires a robust, well-tested algorithm that can handle these varied rules with precision, ensuring accuracy for any year the user selects.</p>
          </section>

          <section id="federal-vs-state">
            <h3>Federal vs. State Holidays: Understanding the Difference</h3>
            <p>A common point of confusion is the distinction between federal and state holidays. The term "federal holiday" specifically applies to employees of the U.S. federal government and government offices in the District of Columbia. It does not legally require private businesses to close. Each of the 50 states has the authority to recognize its own set of public holidays. While most states choose to observe all official federal holidays, they are not obligated to do so. For example, some states may not observe Columbus Day, opting instead to recognize Indigenous Peoples' Day. Conversely, states can also establish their own official holidays that are not on the federal list. Examples include Seward's Day in Alaska, Patriots' Day in Massachusetts and Maine, and Pioneer Day in Utah. Therefore, while the federal calendar provides a national framework, the holidays you get off from work or school can depend on the laws of your state and the policies of your specific employer.</p>
          </section>
          
          <section id="holiday-data-table">
            <h3>Data Table: Federal Holidays and Their Rules</h3>
            <p>This table provides a clear reference for all 11 U.S. federal holidays and the rules that determine their observance date.</p>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-800/50">
                        <tr>
                            <th className="p-3">Holiday Name</th>
                            <th className="p-3">Defining Rule</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">New Year's Day</td>
                            <td className="p-3">January 1</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Martin Luther King, Jr.'s Birthday</td>
                            <td className="p-3">Third Monday in January</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Washington's Birthday (Presidents' Day)</td>
                            <td className="p-3">Third Monday in February</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Memorial Day</td>
                            <td className="p-3">Last Monday in May</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Juneteenth National Independence Day</td>
                            <td className="p-3">June 19</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Independence Day</td>
                            <td className="p-3">July 4</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Labor Day</td>
                            <td className="p-3">First Monday in September</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Columbus Day</td>
                            <td className="p-3">Second Monday in October</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Veterans Day</td>
                            <td className="p-3">November 11</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Thanksgiving Day</td>
                            <td className="p-3">Fourth Thursday in November</td>
                        </tr>
                        <tr className="border-t border-gray-700">
                            <td className="p-3">Christmas Day</td>
                            <td className="p-3">December 25</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <small className="block mt-2">*Note: For fixed-date holidays falling on a weekend, the observance typically moves to the nearest weekday.</small>
          </section>

          <section id="conclusion">
            <h3>Conclusion: The Evolving Calendar of a Nation</h3>
            <p>The U.S. federal holiday calendar is not a static document. It is a dynamic reflection of a nation's history, values, and ongoing story. From the foundational holidays celebrating independence and leadership to modern observances recognizing civil rights and labor movements, each day serves as a national touchstone. The addition of Juneteenth in 2021 is a powerful reminder that this calendar continues to evolve, embracing a more complete and inclusive American narrative. As we mark these days with parades, family gatherings, or quiet reflection, we participate in a shared tradition that connects us to the past and points us toward the future. They are our collective memory, etched into the rhythm of the year.</p>
          </section>

          <section id="faq">
            <h3>Frequently Asked Questions (FAQ)</h3>
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold">How many federal holidays are there in the USA?</h4>
                    <p>There are currently 11 official US federal holidays recognized by the government: New Year's Day, Martin Luther King, Jr.'s Birthday, Washington's Birthday, Memorial Day, Juneteenth, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving, and Christmas.</p>
                </div>
                <div>
                    <h4 className="font-semibold">What is the newest federal holiday?</h4>
                    <p>The newest federal holiday is Juneteenth National Independence Day. It was signed into law by President Joe Biden on June 17, 2021, making it the first new federal holiday since Martin Luther King, Jr. Day was established in 1983.</p>
                </div>
                <div>
                    <h4 className="font-semibold">Do all states observe all federal holidays?</h4>
                    <p>No, not necessarily. While federal holidays apply to federal employees and Washington D.C., individual states can choose which holidays to observe. Most states observe the majority of federal holidays, but there can be variations, and states can also have their own local holidays.</p>
                </div>
                <div>
                    <h4 className="font-semibold">Why is Washington's Birthday often called Presidents' Day?</h4>
                    <p>The official federal holiday is still "Washington's Birthday." However, after the holiday was moved to the third Monday in February as part of the 1971 Uniform Monday Holiday Act, it fell between the birthdays of George Washington (Feb. 22) and Abraham Lincoln (Feb. 12). Marketers began promoting "Presidents' Day" sales, and the name entered popular use as a day to honor all U.S. presidents.</p>
                </div>
            </div>
          </section>
        </div>
      </div>
      <div className="text-center mt-8">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto"
        >
          <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-5 w-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </article>
  );
};

export default SeoArticle;