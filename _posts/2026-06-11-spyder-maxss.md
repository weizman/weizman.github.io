---
enabled: true
layout: post
section: vulnerabilities
tags: Top,Vulnerabilities,Security,Research,Browser,AI,Browser-Extensions,Featured-on-X
title: "Spyder & MaXSS - Two AI side panel extensions with 10M+ users let any website take over any other [𝕏]"
description: SiderAI (10M+ users) and MaxAI (1M+ users) let malicious websites bypass the Same Origin Policy - typing and clicking inside any other site (UXSG) or running code in it (UXSS). Overview plus both technical breakdowns.
keywords: chrome extensions, SiderAI, MaxAI, UXSS, UXSG, same origin policy, AI side panel, browser security
image: /content/img/x/HKiQiM0W0AAFM6r.jpg
original_url: "https://x.com/WeizmanGal/status/2065060237950775350"
original_site: X
original_canonical: false
thumb: /content/img/thumbs/2026-06-11-spyder-maxss.jpg
---

Three threads I posted on X in June 2026, kept here as-is. The full write-ups are on Forever Security: [Spyder & MaXSS](https://forever.security/blog/spyder-and-maxss-chrome-extension-vulnerabilities-put-millions-at-risk/), [Spyder](https://forever.security/blog/spyder-vulnerability-in-chrome-extension-leads-to-uxsg/) and [MaXSS](https://forever.security/blog/maxss-vulnerability-in-chrome-extension-leads-to-uxss/).

## Overview

<p class="thread-src">Thread: <a href="https://x.com/WeizmanGal/status/2065060237950775350">x.com/WeizmanGal/status/2065060237950775350</a></p>

{% raw %}
<div class="tweet">
<p>¹🚨ACT IMMEDIATELY🚨<br>
<br>
We found 2 Chrome extensions with 10M+ combined installations, which allow websites to perform account takeover of any website in your browser<br>
<br>
One even features in Chrome Web Store&#x27;s Top 25 Popular Chart<br>
<br>
BOTH ARE STILL LIVE 🧵</p>
<p><a href="/content/img/x/HKiQiM0W0AAFM6r.jpg"><img src="/content/img/x/HKiQiM0W0AAFM6r.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060237950775350">View on X</a></p>
</div>
<div class="tweet">
<p>²Notes:<br>
* both still live in Chrome store<br>
* the nature of the flaws suggests intentionality<br>
* we approached both vendors - never heard back<br>
* Google were informed too<br>
<br>
Full story here: <a href="https://rebora.io/blog/spyder-and-maxss-chrome-extension-vulnerabilities-put-millions-at-risk">https://rebora.io/blog/spyder-and-maxss-chrome-extension-vulnerabilities-put-millions-at-risk</a><br>
<br>
Technical analysis of the flaws is referred in the last post 👇</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060240593236326">View on X</a></p>
</div>
<div class="tweet">
<p>³Users are eager to adopt AI driven technology and for good reasons<br>
<br>
The Browser AI Side Panel is one of the most attractive AI driven products in the past few years, so naturally new vendors try to build just that<br>
<br>
But such rapidly evolving technologies bear significant risks</p>
<p><a href="/content/img/x/HKiQ1CmXcAAVOq1.jpg"><img src="/content/img/x/HKiQ1CmXcAAVOq1.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060244015694096">View on X</a></p>
</div>
<div class="tweet">
<p>⁴In our research into &quot;widely installed&quot; (&gt;1M devices) AI side panel browser extensions, we found 2 that irresponsibly expose users to the most aggressive security flaws<br>
<br>
Malicious websites can bypass the Same Origin Policy and compromise any website on victims&#x27; browsers</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060247140515956">View on X</a></p>
</div>
<div class="tweet">
<p>⁵At the time of documenting this:<br>
<br>
* MaxAI (&gt;1M installations) enables any website to invoke powers to run code under any other website (aka UXSS)<br>
<br>
* SiderAI (&gt;10M installations) enables any website to invoke typing/keyboard gestures within any other website (coined UXSG)</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060249229255137">View on X</a></p>
</div>
<div class="tweet">
<p>⁶From a technical perspective, both flaws were made exploitable due to improper sanitization of incoming message/gesture events<br>
<br>
Each of their content-scripts is privileged enough to pass on to the background some set of commands<br>
<br>
Websites are able to invoke such commands too</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060251322253553">View on X</a></p>
</div>
<div class="tweet">
<p>⁷The flaws were implemented very irresponsibly<br>
<br>
So much that it made us believe these aren&#x27;t mistakes - but perhaps intentionally designed backdoors<br>
<br>
Could this be how malware is sophistically distributed now? Through loose penetrable &quot;features&quot;? Too loose to prove malintent?</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065060253549334613">View on X</a></p>
</div>
<div class="tweet">
<p>⁸Either way, millions of users are at risk actively<br>
<br>
To mitigate exposure, refer to the main blog for instructions on how to remove the extensions<br>
<br>
* MaXSS technical analysis - <a href="https://x.com/WeizmanGal/status/2065064139353907468?s=20">https://x.com/WeizmanGal/status/2065064139353907468?s=20</a><br>
* Spyder technical analysis - <a href="https://x.com/WeizmanGal/status/2065062671649587532?s=20">https://x.com/WeizmanGal/status/2065062671649587532?s=20</a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064557249286651">View on X</a></p>
</div>
<div class="tweet">
<p>@tuckner @SocketSecurity @feross big story you might like</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2066122342476939656">View on X</a></p>
</div>
{% endraw %}

## Spyder - SiderAI lets any site click and type in any other site (UXSG)

<p class="thread-src">Thread: <a href="https://x.com/WeizmanGal/status/2065062671649587532">x.com/WeizmanGal/status/2065062671649587532</a></p>

{% raw %}
<div class="tweet">
<p>¹🚨ACT IMMEDIATELY🚨<br>
<br>
SiderAI Chrome extension exposes its 10M+ users to a critical vulnerability<br>
<br>
Attackers can exploit it to perform UXSG which could translate to leakage of information, invocation of operations and even account takeover<br>
<br>
Read the technical analysis below 🧵</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062671649587532">View on X</a></p>
</div>
<div class="tweet">
<p>²If you&#x27;re missing some context, you may want to first read through the main post which focuses on the scope of this research and what is SiderAI Chrome extension<br>
<br>
<a href="https://x.com/WeizmanGal/status/2065060237950775350">https://x.com/WeizmanGal/status/2065060237950775350</a><br>
<br>
In SiderAI, the vulnerability is aggressively irresponsible</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062673578869141">View on X</a></p>
</div>
<div class="tweet">
<p>³With some guidance, assisted by Claude, I was able to identify an event listener in SiderAI&#x27;s content-script that was registered against &quot;dragstart&quot;<br>
<br>
The listener grabs an arbitrary URL that appears in a DOM attribute and then does two things:</p>
<p><a href="/content/img/x/HKiSgbMXYAAEu4y.jpg"><img src="/content/img/x/HKiSgbMXYAAEu4y.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062676632363044">View on X</a></p>
</div>
<div class="tweet">
<p>⁴First, it sends it to the background to &quot;remove restrictions&quot;<br>
<br>
What does that mean?<br>
<br>
Apparently, the background deliberately weakens security headers restrictions on the origin of the URL to make it embeddable via iframe<br>
<br>
After that, it embeds the iframe in the webpage<br>
But why?</p>
<p><a href="/content/img/x/HKiSspCXIAAVUc2.jpg"><img src="/content/img/x/HKiSspCXIAAVUc2.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062680872837445">View on X</a></p>
</div>
<div class="tweet">
<p>⁵From SiderAI&#x27;s PoV, this is a feature<br>
<br>
It&#x27;s part of a flow that allows users to embed websites they&#x27;re logged into and use SiderAI capabilities to investigate them using AI<br>
<br>
And since websites use CSP/XFO security headers to refuse to be embedded - SiderAI simply drops them</p>
<p><a href="/content/img/x/HKiSy5OW0AAfii2.jpg"><img src="/content/img/x/HKiSy5OW0AAfii2.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062684551160015">View on X</a></p>
</div>
<div class="tweet">
<p>⁶But how does SiderAI manipulate them once it embeds them?<br>
<br>
In addition to this, SiderAI implements a postMessage communication channel between its content-script and the iframe to fire typing/clicking commands at it so it could mimic user activation within the embedded website</p>
<p><a href="/content/img/x/HKiTLJoXwAEPMX-.png"><img src="/content/img/x/HKiTLJoXwAEPMX-.png" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062688116383746">View on X</a></p>
</div>
<div class="tweet">
<p>⁷However, the channel lacks sanitization, so any website can trigger these commands too<br>
<br>
Ultimately, since these two narratives can be invoked by any website:<br>
<br>
1) Weaken and embed any website in the world<br>
2) trigger typing/clicking gestures within it<br>
<br>
attackers can perform UXSG</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062690259616156">View on X</a></p>
</div>
<div class="tweet">
<p>⁸Meaning, they can click and type inside any other website in the victim&#x27;s browser (UXSG=Universal Cross Site Gesturing)<br>
<br>
Putting it all together and providing Claude with this entire context, it was able to one-shot produce a fully functioning exploit of this:</p>
<p><a href="/content/img/x/HKiTWMPXoAA-ys8.jpg"><img src="/content/img/x/HKiTWMPXoAA-ys8.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062693073989691">View on X</a></p>
</div>
<div class="tweet">
<p>⁹To prove real world impact, we chose Gemini for this demo<br>
<br>
We showed how we abuse SiderAI to weaken its iframe restrictions and embed it<br>
<br>
We then use CSS to hide the iframe injected by SiderAI to make the attack invisible<br>
<br>
Then, after Gemini loads hiddenly, the attack starts</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062695758373022">View on X</a></p>
</div>
<div class="tweet">
<p>¹⁰We then use clicks &amp; types to<br>
<br>
1) Start a new chat<br>
2) Type in a prompt asking Gemini to leak Calendar and Gmail info of the user<br>
3) Hit the &quot;Share chat&quot; button<br>
4) Visit the generated link by clicking it<br>
<br>
Since the redirect is leaked to the embedder (another SiderAI feature),</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062697641676895">View on X</a></p>
</div>
<div class="tweet">
<p>¹¹We now hold a public link pointing at the answer Gemini produces for asking it to expose sensitive information regarding the authenticated user<br>
<br>
The impact?<br>
<br>
Any website can abuse SiderAI to arbitrarily embed websites and artificially click and type within them</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062699839398017">View on X</a></p>
</div>
<div class="tweet">
<p>¹²From there, attackers can accomplish account takeover, access to sensitive data, invocation of arbitrary operations and more against Claude, Gemini, Gmail or any other site<br>
<br>
To dive deeper into the research &amp; analysis, refer to SiderAI technical blog at <a href="https://rebora.io/blog/spyder-vulnerability-in-chrome-extension-leads-to-uxsg">https://rebora.io/blog/spyder-vulnerability-in-chrome-extension-leads-to-uxsg</a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065062701609488883">View on X</a></p>
</div>
{% endraw %}

## MaXSS - MaxAI lets any site run code in any other site (UXSS)

<p class="thread-src">Thread: <a href="https://x.com/WeizmanGal/status/2065064139353907468">x.com/WeizmanGal/status/2065064139353907468</a></p>

{% raw %}
<div class="tweet">
<p>¹🚨ACT IMMEDIATELY🚨<br>
<br>
MaxAI Chrome extension exposes its 1M+ users to a critical vulnerability<br>
<br>
Attackers can exploit it to take screenshots of any website in your browser, perform UXSS and more<br>
<br>
Read the technical analysis below 🧵</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064139353907468">View on X</a></p>
</div>
<div class="tweet">
<p>²If you&#x27;re missing some context, you may want to first read through the main post which focuses on the scope of this research and what is MaxAI Chrome extension<br>
<br>
<a href="https://x.com/WeizmanGal/status/2065060237950775350">https://x.com/WeizmanGal/status/2065060237950775350</a><br>
<br>
In MaxAI, the vulnerability was suspiciously straightforward</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064141107118094">View on X</a></p>
</div>
<div class="tweet">
<p>³The background accepts a type of command called &quot;RUN_BACKGROUND_FUNCTION&quot; which expects 3 arguments: command, name and data<br>
<br>
In reality, these are mapped out to invoke arbitrary elevated permissions reserved only to extensions</p>
<p><a href="/content/img/x/HKiUK7FXAAAyAfg.jpg"><img src="/content/img/x/HKiUK7FXAAAyAfg.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064144294854685">View on X</a></p>
</div>
<div class="tweet">
<p>⁴To put simply, the content-script is capable of asking the background process to invoke any extension-level capabilities MaxAI has access to<br>
<br>
In reality, the list MaxAI is exposed to translates to some really powerful stuff<br>
<br>
But this loose API design isn’t the end of it</p>
<p><a href="/content/img/x/HKiUSXrWsAANx3Q.png"><img src="/content/img/x/HKiUSXrWsAANx3Q.png" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064147830607946">View on X</a></p>
</div>
<div class="tweet">
<p>⁵In addition, the content-script wrongly respects command messages coming from the webpage itself and passes them on to the background as-is without sanitizing them<br>
<br>
Combining the 2 narratives, websites are capable of making the background invoke extension level powers for them</p>
<p><a href="/content/img/x/HKiUZasXcAAu0x6.jpg"><img src="/content/img/x/HKiUZasXcAAu0x6.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064151324492146">View on X</a></p>
</div>
<div class="tweet">
<p>⁶All it takes for websites to exploit this is to send this message via postMessage against the current WindowProxy<br>
<br>
MaxAI&#x27;s content-script picks this up, sends it to the background which then executes the command &amp; provided arguments and responds with the result to the sender</p>
<p><a href="/content/img/x/HKiUgFvX0AACIO4.png"><img src="/content/img/x/HKiUgFvX0AACIO4.png" alt="" loading="lazy"></a></p>
<p><a href="/content/img/x/HKiUk7wWMAA4YiH.png"><img src="/content/img/x/HKiUk7wWMAA4YiH.png" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064154721853757">View on X</a></p>
</div>
<div class="tweet">
<p>⁷The example above shows how attackers are able to query all opened tabs in the victim&#x27;s browser, but the long list of permissions displayed earlier enables far more damage<br>
<br>
For example, sending [&#x27;tabs&#x27;,&#x27;captureVisibleTab&#x27;,[]] gets us b64 screenshot of the tab 👀</p>
<p><a href="/content/img/x/HKiUrOIXEAAgeYQ.jpg"><img src="/content/img/x/HKiUrOIXEAAgeYQ.jpg" alt="" loading="lazy"></a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064158500880392">View on X</a></p>
</div>
<div class="tweet">
<p>⁸The peak of this research was obtaining UXSS<br>
<br>
&quot;scripting&quot; might seem like the place to look, but it only supports running predefined content-scripts or actual function objects which are not passable via postMessages<br>
<br>
The way to UXSS goes through &quot;declarativeNetRequest&quot;</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064160858190316">View on X</a></p>
</div>
<div class="tweet">
<p>⁹Abusing DNR to perform UXSS was made possible thanks to a technique I demonstrated a while ago called &quot;DinNeR Serving&quot;<br>
<br>
The gist of it? Use it against an origin by:<br>
<br>
1) canceling CSP/XFO/etc on the origin and;<br>
2) redirecting some script loaded in it with an evil one</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064162753925378">View on X</a></p>
</div>
<div class="tweet">
<p>¹⁰(Read more on DinNer Serving here <a href="https://x.com/WeizmanGal/status/2028897144439226539?s=20">https://x.com/WeizmanGal/status/2028897144439226539?s=20</a>)<br>
<br>
Since &quot;declarativeNetRequest&quot; was in the list of APIs invocable via MaxAI&#x27;s &quot;RUN_BACKGROUND_FUNCTION&quot;, malicious websites could easily deploy DinNeR Serving to make arbitrary code run under any origin - aka UXSS</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064164670759084">View on X</a></p>
</div>
<div class="tweet">
<p>¹¹The impact?<br>
<br>
Any website can abuse MaxAI to run arbitrary code under any cross origin in your browser<br>
<br>
From there, attackers can accomplish account takeover, access to sensitive data, invocation of arbitrary operations and more against Claude, Gemini, Gmail or any other site</p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064166893732153">View on X</a></p>
</div>
<div class="tweet">
<p>To dive deeper into the research and the analysis, refer to MaxAI technical blog at <a href="https://rebora.io/blog/maxss-vulnerability-in-chrome-extension-leads-to-uxss">https://rebora.io/blog/maxss-vulnerability-in-chrome-extension-leads-to-uxss</a></p>
<p class="tweet-link"><a href="https://x.com/WeizmanGal/status/2065064169146036261">View on X</a></p>
</div>
{% endraw %}
