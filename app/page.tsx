import { feedItems, metrics, postDrafts } from "../lib/data";

const topPick = feedItems[0];

function scoreTone(score: number) {
  if (score >= 90) return "scoreTop";
  if (score >= 85) return "scoreHigh";
  return "scoreMid";
}

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="heroText">
          <span className="eyebrow">Premium Editorial System</span>
          <h1>Aashishngupta.ai Content Studio</h1>
          <p className="heroCopy">
            Curate the best AI stories, rank what deserves attention, turn it into
            premium branded content, and push it to Instagram only when you approve.
          </p>
          <div className="heroActions">
            <button className="primaryAction">Generate Top Pick</button>
            <button className="ghostAction">Sync Latest Feeds</button>
          </div>
        </div>

        <div className="topPickCard">
          <div className="topPickHeader">
            <span className="eyebrow">Top Ranked Story</span>
            <span className={`scorePill ${scoreTone(topPick.score)}`}>{topPick.score}/100</span>
          </div>
          <h2>{topPick.title}</h2>
          <p>{topPick.summary}</p>
          <div className="topPickMeta">
            <span>{topPick.category}</span>
            <span>{topPick.source}</span>
            <span>{topPick.publishedAt}</span>
          </div>
          <div className="topPickFooter">
            <strong>Why it matters</strong>
            <p>{topPick.whyItMatters}</p>
          </div>
        </div>
      </section>

      <section className="metricsGrid">
        {metrics.map((metric) => (
          <article className="metricCard" key={metric.label}>
            <span className="metricLabel">{metric.label}</span>
            <strong>{metric.value}</strong>
            <p>{metric.note}</p>
          </article>
        ))}
      </section>

      <section className="contentGrid">
        <article className="panel panelLarge">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">Step 1</span>
              <h3>Curated Feed Radar</h3>
            </div>
            <button className="ghostAction compact">Manage Sources</button>
          </div>

          <div className="feedTable">
            {feedItems.map((item) => (
              <div className="feedRow" key={item.id}>
                <div className="feedMain">
                  <div className="feedTitleRow">
                    <span className="categoryTag">{item.category}</span>
                    <span className={`scorePill ${scoreTone(item.score)}`}>{item.score}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.summary}</p>
                </div>

                <div className="feedMeta">
                  <span>{item.source}</span>
                  <span>{item.publishedAt}</span>
                  <span>{item.sourceQuality}</span>
                  <span>{item.actionability} Actionability</span>
                </div>

                <div className="feedActions">
                  <button className="secondaryAction">Preview Angle</button>
                  <button className="primaryAction compact">Generate Post</button>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">Step 2</span>
              <h3>Publishing Rules</h3>
            </div>
          </div>

          <div className="rulesList">
            <div className="ruleCard">
              <strong>Post Immediately</strong>
              <p>Score above 90, high relevance, strong source, and no recent duplicate.</p>
            </div>
            <div className="ruleCard">
              <strong>Review Carefully</strong>
              <p>Score 80-89, useful but needs angle refinement or cleaner framing.</p>
            </div>
            <div className="ruleCard">
              <strong>Reject Quietly</strong>
              <p>Low clarity, weak source, repetitive story, or hype without value.</p>
            </div>
            <div className="ruleCard">
              <strong>Balance the Feed</strong>
              <p>Do not let news dominate. Keep tools, prompts, concepts, and funding in rotation.</p>
            </div>
          </div>
        </article>
      </section>

      <section className="contentGrid reviewGrid">
        <article className="panel panelLarge">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">Step 3</span>
              <h3>Review Generated Posts</h3>
            </div>
            <button className="ghostAction compact">Open Design Queue</button>
          </div>

          <div className="draftList">
            {postDrafts.map((draft) => (
              <article className="draftCard" key={draft.id}>
                <div className="draftVisual">
                  <div className="mockPost">
                    <span className="mockBadge">{draft.template}</span>
                    <h4>{draft.hook}</h4>
                    <p>Layman-friendly summary layout with premium editorial styling.</p>
                    <span className="mockHandle">@aashishngupta.ai</span>
                  </div>
                </div>

                <div className="draftBody">
                  <div className="draftMetaRow">
                    <span className="categoryTag">{draft.format}</span>
                    <span className={`scorePill ${scoreTone(draft.score)}`}>{draft.score}</span>
                    <span className="statusTag">{draft.status}</span>
                  </div>
                  <h4>{draft.hook}</h4>
                  <p>{draft.caption}</p>
                  <div className="draftDetails">
                    <span>Template: {draft.template}</span>
                    <span>CTA: {draft.cta}</span>
                    <span>Scheduled: {draft.eta}</span>
                  </div>
                  <div className="feedActions">
                    <button className="secondaryAction">Edit Copy</button>
                    <button className="secondaryAction">Preview Design</button>
                    <button className="primaryAction compact">Approve & Queue</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">Step 4</span>
              <h3>Push to Instagram</h3>
            </div>
          </div>

          <div className="publishCard">
            <span className="eyebrow">Connected Channel</span>
            <h4>@aashishngupta.ai</h4>
            <p>
              Queue approved posts, assign time slots, and publish with one click after
              final review.
            </p>
            <div className="publishChecklist">
              <span>Instagram Professional account linked</span>
              <span>Caption + hashtags generated</span>
              <span>Design asset approved</span>
              <span>Source stored for compliance</span>
            </div>
            <button className="primaryAction fullWidth">Push Approved Post</button>
          </div>
        </article>
      </section>

      <section className="panel roadmapPanel">
        <div className="panelHeader">
          <div>
            <span className="eyebrow">Build Path</span>
            <h3>What gets wired next</h3>
          </div>
        </div>

        <div className="roadmapGrid">
          <article className="roadmapCard">
            <strong>Live Feeds</strong>
            <p>Replace mocked feed data with RSS, APIs, and source-specific cleaning jobs.</p>
          </article>
          <article className="roadmapCard">
            <strong>Ranking Engine</strong>
            <p>Compute scores from relevance, novelty, clarity, virality, and recent coverage.</p>
          </article>
          <article className="roadmapCard">
            <strong>Design Generation</strong>
            <p>Render premium single-post and carousel templates with your brand system.</p>
          </article>
          <article className="roadmapCard">
            <strong>Instagram Publishing</strong>
            <p>Connect Meta APIs for final push, scheduling, logging, and publishing feedback.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
