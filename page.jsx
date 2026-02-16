'use client';

import React, { useState } from 'react';

export default function TheAlignmentAlmanac() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  const analyzeContent = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4000,
          messages: [{
            role: 'user',
            content: `You are a cultural strategist analyzing brand concepts for their cultural resonance—both present and future. Analyze this concept:

"${input}"

Provide your analysis in this EXACT JSON structure (no markdown, just pure JSON):
{
  "presentReception": {
    "overall": "high/medium/low cultural alignment",
    "internetResponse": "how this lands online right now",
    "authenticityRead": "genuine vs performative assessment",
    "platformFit": "where this resonates vs where it struggles"
  },
  "futureOutlook": {
    "twoYears": "how this feels in 2028 - fresh, neutral, or dated",
    "fiveYears": "longevity assessment for 2031",
    "culturalStaying": "will this have staying power or feel like a moment"
  },
  "riskAssessment": {
    "backlashPotential": "high/medium/low",
    "concerns": ["specific concern 1", "specific concern 2"],
    "timingIssues": "is this too early, too late, or right on time"
  },
  "refinedApproaches": [
    {
      "angle": "Succinct title for this positioning",
      "essence": "What makes this work better culturally",
      "futureProof": "Why this ages well"
    },
    {
      "angle": "Second alternative title",
      "essence": "What makes this resonate",
      "futureProof": "Longevity factor"
    }
  ]
}`
          }]
        })
      });

      const data = await response.json();
      const content = data.content[0].text;
      
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setResults(parsed);
        setCurrentPage(1);
      }
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const pages = results ? [
    { type: 'cover' },
    { type: 'present', data: results.presentReception },
    { type: 'future', data: results.futureOutlook },
    { type: 'risk', data: results.riskAssessment },
    ...results.refinedApproaches.map((approach, idx) => ({ 
      type: 'approach', 
      data: approach, 
      number: idx + 1 
    }))
  ] : [];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#e8e4dc',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem',
      fontFamily: "'Crimson Pro', serif"
    }}>
      <div style={{
        width: '100%',
        maxWidth: '800px',
        background: '#e8e4dc',
        minHeight: '900px',
        position: 'relative',
        paddingTop: '60px',
        paddingBottom: '100px'
      }}>
        {/* Content */}
        <div style={{
          padding: '0 80px',
          textAlign: 'center'
        }}>
          {!results && (
            <>
              <div style={{
                marginBottom: '60px'
              }}>
                <div style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.15em',
                  color: '#666',
                  marginBottom: '40px',
                  fontFamily: "'EB Garamond', serif"
                }}>
                  01.
                </div>
                <h1 style={{
                  fontSize: '1.1rem',
                  fontWeight: 400,
                  letterSpacing: '0.05em',
                  color: '#2a2a2a',
                  marginBottom: '50px',
                  fontFamily: "'EB Garamond', serif",
                  textTransform: 'uppercase'
                }}>
                  The Alignment Almanac
                </h1>
              </div>

              <p style={{
                fontSize: '0.85rem',
                lineHeight: 2,
                color: '#4a4a4a',
                marginBottom: '40px',
                fontWeight: 300,
                maxWidth: '600px',
                margin: '0 auto 40px',
                fontFamily: "'EB Garamond', serif"
              }}>
                Whether you're defining your brand's essence or pressure-testing a new concept—describe the world you're building, the feeling you want to evoke, the story only you can tell. Share your positioning, your pillars, the vision that distinguishes you from everything else.
              </p>

              <p style={{
                fontSize: '0.85rem',
                lineHeight: 2,
                color: '#4a4a4a',
                marginBottom: '50px',
                fontWeight: 300,
                maxWidth: '600px',
                margin: '0 auto 50px',
                fontFamily: "'EB Garamond', serif"
              }}>
                Each vision carries its own resonance—a way it lands now, and a way it endures. We'll assess how your concept aligns with culture today, and how it will weather the years ahead.
              </p>

              <div style={{
                fontStyle: 'italic',
                fontSize: '0.8rem',
                color: '#666',
                marginBottom: '60px',
                fontFamily: "'EB Garamond', serif"
              }}>
                "Transform the immediate into something enduring"
              </div>

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Begin here..."
                style={{
                  width: '100%',
                  minHeight: '200px',
                  padding: '1.5rem',
                  fontSize: '0.85rem',
                  fontFamily: "'EB Garamond', serif",
                  border: 'none',
                  background: 'rgba(255,255,255,0.4)',
                  resize: 'none',
                  marginBottom: '30px',
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: '#2a2a2a',
                  textAlign: 'center'
                }}
              />

              <button
                onClick={analyzeContent}
                disabled={loading || !input.trim()}
                style={{
                  background: 'transparent',
                  color: '#2a2a2a',
                  border: '1px solid #8a8a8a',
                  padding: '0.8rem 3rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  cursor: loading ? 'wait' : 'pointer',
                  fontFamily: "'EB Garamond', serif",
                  textTransform: 'uppercase',
                  opacity: loading || !input.trim() ? 0.3 : 1,
                  transition: 'all 0.3s',
                  fontWeight: 400
                }}
              >
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
            </>
          )}

          {results && currentPage > 0 && (
            <>
              {pages[currentPage].type === 'present' && (
                <div>
                  <div style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    color: '#666',
                    marginBottom: '40px',
                    fontFamily: "'EB Garamond', serif"
                  }}>
                    {String(currentPage).padStart(2, '0')}.
                  </div>
                  <h2 style={{
                    fontSize: '1.1rem',
                    fontWeight: 400,
                    letterSpacing: '0.05em',
                    color: '#2a2a2a',
                    marginBottom: '60px',
                    fontFamily: "'EB Garamond', serif",
                    textTransform: 'uppercase'
                  }}>
                    Present Reception
                  </h2>

                  <div style={{
                    textAlign: 'left',
                    maxWidth: '600px',
                    margin: '0 auto',
                    display: 'grid',
                    gap: '40px'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Cultural Alignment
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.overall}
                      </div>
                    </div>

                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Internet Response
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.internetResponse}
                      </div>
                    </div>

                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Authenticity Read
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.authenticityRead}
                      </div>
                    </div>

                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Platform Dynamics
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.platformFit}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {pages[currentPage].type === 'future' && (
                <div>
                  <div style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    color: '#666',
                    marginBottom: '40px',
                    fontFamily: "'EB Garamond', serif"
                  }}>
                    {String(currentPage).padStart(2, '0')}.
                  </div>
                  <h2 style={{
                    fontSize: '1.1rem',
                    fontWeight: 400,
                    letterSpacing: '0.05em',
                    color: '#2a2a2a',
                    marginBottom: '60px',
                    fontFamily: "'EB Garamond', serif",
                    textTransform: 'uppercase'
                  }}>
                    Future Outlook
                  </h2>

                  <div style={{
                    textAlign: 'left',
                    maxWidth: '600px',
                    margin: '0 auto',
                    display: 'grid',
                    gap: '40px'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Two Years
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.twoYears}
                      </div>
                    </div>

                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Five Years
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.fiveYears}
                      </div>
                    </div>

                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Cultural Staying Power
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.culturalStaying}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {pages[currentPage].type === 'risk' && (
                <div>
                  <div style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    color: '#666',
                    marginBottom: '40px',
                    fontFamily: "'EB Garamond', serif"
                  }}>
                    {String(currentPage).padStart(2, '0')}.
                  </div>
                  <h2 style={{
                    fontSize: '1.1rem',
                    fontWeight: 400,
                    letterSpacing: '0.05em',
                    color: '#2a2a2a',
                    marginBottom: '60px',
                    fontFamily: "'EB Garamond', serif",
                    textTransform: 'uppercase'
                  }}>
                    Risk Assessment
                  </h2>

                  <div style={{
                    textAlign: 'left',
                    maxWidth: '600px',
                    margin: '0 auto',
                    display: 'grid',
                    gap: '40px'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Backlash Potential
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.backlashPotential}
                      </div>
                    </div>

                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#999',
                        marginBottom: '12px',
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        Timing
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#2a2a2a',
                        lineHeight: 1.9,
                        fontWeight: 300,
                        fontFamily: "'EB Garamond', serif"
                      }}>
                        {pages[currentPage].data.timingIssues}
                      </div>
                    </div>

                    {pages[currentPage].data.concerns.length > 0 && (
                      <div>
                        <div style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: '#999',
                          marginBottom: '12px',
                          fontFamily: "'EB Garamond', serif"
                        }}>
                          Considerations
                        </div>
                        {pages[currentPage].data.concerns.map((concern, idx) => (
                          <div key={idx} style={{
                            fontSize: '0.85rem',
                            color: '#2a2a2a',
                            lineHeight: 1.9,
                            fontWeight: 300,
                            marginBottom: '12px',
                            fontFamily: "'EB Garamond', serif"
                          }}>
                            {concern}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {pages[currentPage].type === 'approach' && (
                <div>
                  <div style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    color: '#666',
                    marginBottom: '40px',
                    fontFamily: "'EB Garamond', serif"
                  }}>
                    {String(currentPage).padStart(2, '0')}.
                  </div>
                  <h2 style={{
                    fontSize: '1.1rem',
                    fontWeight: 400,
                    letterSpacing: '0.05em',
                    color: '#2a2a2a',
                    marginBottom: '60px',
                    fontFamily: "'EB Garamond', serif",
                    textTransform: 'uppercase'
                  }}>
                    Refined Approach {pages[currentPage].number}
                  </h2>

                  <div style={{
                    textAlign: 'center',
                    maxWidth: '600px',
                    margin: '0 auto'
                  }}>
                    <h3 style={{
                      fontSize: '1rem',
                      fontWeight: 400,
                      marginBottom: '50px',
                      color: '#2a2a2a',
                      lineHeight: 1.6,
                      fontFamily: "'EB Garamond', serif"
                    }}>
                      {pages[currentPage].data.angle}
                    </h3>

                    <div style={{
                      textAlign: 'left',
                      display: 'grid',
                      gap: '40px'
                    }}>
                      <div>
                        <div style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: '#999',
                          marginBottom: '12px',
                          fontFamily: "'EB Garamond', serif"
                        }}>
                          Cultural Resonance
                        </div>
                        <div style={{
                          fontSize: '0.85rem',
                          color: '#2a2a2a',
                          lineHeight: 1.9,
                          fontWeight: 300,
                          fontFamily: "'EB Garamond', serif"
                        }}>
                          {pages[currentPage].data.essence}
                        </div>
                      </div>

                      <div>
                        <div style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: '#999',
                          marginBottom: '12px',
                          fontFamily: "'EB Garamond', serif"
                        }}>
                          Longevity
                        </div>
                        <div style={{
                          fontSize: '0.85rem',
                          color: '#2a2a2a',
                          lineHeight: 1.9,
                          fontWeight: 300,
                          fontFamily: "'EB Garamond', serif"
                        }}>
                          {pages[currentPage].data.futureProof}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div style={{
                position: 'absolute',
                bottom: '40px',
                left: '80px',
                right: '80px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <button
                  onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                  disabled={currentPage === 0}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    cursor: currentPage === 0 ? 'default' : 'pointer',
                    color: currentPage === 0 ? '#ccc' : '#666',
                    fontFamily: "'EB Garamond', serif",
                    textTransform: 'uppercase',
                    fontWeight: 400
                  }}
                >
                  {currentPage > 0 && '← Previous'}
                </button>

                {currentPage === pages.length - 1 ? (
                  <button
                    onClick={() => {
                      setResults(null);
                      setCurrentPage(0);
                      setInput('');
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      fontSize: '0.7rem',
                      letterSpacing: '0.15em',
                      cursor: 'pointer',
                      color: '#2a2a2a',
                      fontFamily: "'EB Garamond', serif",
                      textTransform: 'uppercase',
                      fontWeight: 400
                    }}
                  >
                    New Analysis →
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentPage(Math.min(pages.length - 1, currentPage + 1))}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      fontSize: '0.7rem',
                      letterSpacing: '0.15em',
                      cursor: 'pointer',
                      color: '#666',
                      fontFamily: "'EB Garamond', serif",
                      textTransform: 'uppercase',
                      fontWeight: 400
                    }}
                  >
                    Next →
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:wght@300;400;500&family=Crimson+Pro:wght@300;400&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          margin: 0;
          padding: 0;
        }

        textarea:focus,
        button:focus {
          outline: none;
        }

        button:hover:not(:disabled) {
          opacity: 0.6;
        }

        textarea::placeholder {
          color: #999;
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
}
