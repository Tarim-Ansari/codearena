import { useState } from 'react';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import {
  BannerFlag,
  PixelRewardGraphic,
} from '../../components/common/PixelGraphics';
import { useStudent } from '../../context/StudentContext';
import {
  Gift,
  Star,
  Clock,
  CheckCircle2,
  Info,
  X,
  Sparkles,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function Rewards() {
  const { availablePoints, rewards, redemptions, redeemReward } = useStudent();

  // Redemption Confirmation Modal State
  const [selectedReward, setSelectedReward] = useState(null);
  const [redeemSuccessMsg, setRedeemSuccessMsg] = useState(null);
  const [redeemErrorMsg, setRedeemErrorMsg] = useState(null);

  const handleOpenRedeemModal = (reward) => {
    setRedeemErrorMsg(null);
    setSelectedReward(reward);
  };

  const handleConfirmRedeem = () => {
    if (!selectedReward) return;
    try {
      redeemReward(selectedReward.id);
      setRedeemSuccessMsg(`🎉 Successfully redeemed "${selectedReward.title}"! Collect at campus kiosk.`);
      setSelectedReward(null);
      setTimeout(() => setRedeemSuccessMsg(null), 5000);
    } catch (err) {
      setRedeemErrorMsg(err.message || 'Redemption failed.');
    }
  };

  return (
    <ArcadeLayout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        {/* Floating Success Banner */}
        {redeemSuccessMsg && (
          <div
            style={{
              position: 'fixed',
              top: 75,
              right: 24,
              zIndex: 100,
              padding: '12px 20px',
              borderRadius: 6,
              background: '#064e3b',
              border: '2px solid #22c55e',
              color: '#86efac',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              fontWeight: 'bold',
              boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
            }}
          >
            {redeemSuccessMsg}
          </div>
        )}

        {/* Top Header Banner with Wreath & Pennants */}
        <div className="rpg-header-banner">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <BannerFlag width={36} height={46} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                <Gift className="w-6 h-6 text-amber-400" />
                <h2 className="rpg-banner-title">REWARDS</h2>
                <Gift className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="rpg-banner-ribbon">Redeem your earned points</span>
              </div>
            </div>
            <BannerFlag width={36} height={46} />
          </div>
        </div>

        {/* Top Section: Available Points Card (Left) + Redemption History (Right) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '380px 1fr',
            gap: 20,
            marginBottom: 24,
            alignItems: 'stretch',
          }}
        >
          {/* Left Card: Available Points */}
          <div
            className="rpg-panel-gold"
            style={{
              padding: '24px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            {/* Purple Banner Ribbon with Gold Star */}
            <div
              style={{
                width: 70,
                height: 84,
                background: '#4c1d95',
                border: '2px solid #a855f7',
                borderRadius: '4px 4px 10px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: '#f59e0b',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #fde047',
                }}
              >
                <Star className="w-6 h-6 fill-white text-white" />
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#cbd5e1',
                }}
              >
                Available Points:
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: 32,
                  fontWeight: 'bold',
                  color: '#fbbf24',
                  textShadow: '2px 2px 0 #78350f, 0 0 16px rgba(251, 191, 36, 0.4)',
                  marginTop: 6,
                }}
              >
                {availablePoints.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Right Card: Redemption History */}
          <div className="rpg-panel-gold" style={{ padding: '16px 20px' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                fontWeight: 'bold',
                color: '#fbbf24',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>📋 Redemption History</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {redemptions.map((red) => {
                const isCollected = red.status === 'Collected';

                return (
                  <div
                    key={red.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      background: '#090c10',
                      border: '1px solid #1e293b',
                      borderRadius: 5,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          background: '#1e293b',
                          borderRadius: 4,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fbbf24',
                        }}
                      >
                        <Gift className="w-4 h-4" />
                      </div>
                      <div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: '#f8fafc' }}>
                          {red.title}
                        </div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#64748b' }}>
                          Redeemed on {red.date}
                        </div>
                      </div>
                    </div>

                    {/* Status Pill Button */}
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 4,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        fontWeight: 'bold',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        background: isCollected ? '#064e3b' : '#1e3a8a',
                        border: isCollected ? '1px solid #22c55e' : '1px solid #3b82f6',
                        color: isCollected ? '#86efac' : '#bfdbfe',
                      }}
                    >
                      {isCollected ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                      <span>{red.status}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section: Available Rewards Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            fontWeight: 'bold',
            color: '#fbbf24',
            marginBottom: 14,
          }}
        >
          <Gift className="w-4 h-4 text-amber-400" />
          <span>Available Rewards</span>
        </div>

        {/* Rewards Grid (4 Items) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
            marginBottom: 24,
          }}
        >
          {rewards.map((reward) => {
            const canAfford = availablePoints >= reward.points;
            const inStock = reward.stock > 0;

            return (
              <div
                key={reward.id}
                className="rpg-panel-gold"
                style={{
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                {/* Artwork Graphic */}
                <div style={{ minHeight: 65, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PixelRewardGraphic itemId={reward.id} size={70} />
                </div>

                {/* Title & Description */}
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 14,
                      fontWeight: 'bold',
                      color: '#f8fafc',
                      margin: '0 0 4px 0',
                    }}
                  >
                    {reward.title}
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 11,
                      color: '#94a3b8',
                      margin: 0,
                      lineHeight: 1.3,
                      minHeight: 28,
                    }}
                  >
                    {reward.desc}
                  </p>
                </div>

                {/* Points & Stock Status */}
                <div style={{ width: '100%', borderTop: '1px solid #1e293b', paddingTop: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                    <span style={{ color: '#fbbf24', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {reward.points.toLocaleString()} Points
                    </span>
                    <span style={{ color: inStock ? '#94a3b8' : '#f87171' }}>
                      In Stock: {reward.stock}
                    </span>
                  </div>

                  {/* Redeem Button */}
                  <button
                    type="button"
                    onClick={() => handleOpenRedeemModal(reward)}
                    disabled={!canAfford || !inStock}
                    className="btn-arcade btn-arcade-green"
                    style={{ width: '100%', marginTop: 10, fontSize: 10, padding: '8px 12px' }}
                  >
                    {!inStock ? 'Out of Stock' : !canAfford ? 'Need More XP' : 'Redeem'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Info Banner */}
        <div
          className="rpg-panel-stone"
          style={{
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            color: '#fbbf24',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            textAlign: 'center',
          }}
        >
          <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>Collect redeemed rewards at the campus kiosk. Availability may vary.</span>
        </div>

        {/* Redemption Confirmation Modal */}
        {selectedReward && (
          <div className="rpg-modal-overlay">
            <div className="rpg-modal-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: 12, color: '#fbbf24', margin: 0 }}>
                  CONFIRM REDEMPTION
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedReward(null)}
                  style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {redeemErrorMsg && (
                <div style={{ padding: '8px 12px', background: '#450a0a', border: '1px solid #ef4444', color: '#fca5a5', borderRadius: 4, fontSize: 12, marginBottom: 12 }}>
                  {redeemErrorMsg}
                </div>
              )}

              <div style={{ textAlign: 'center', margin: '14px 0' }}>
                <PixelRewardGraphic itemId={selectedReward.id} size={80} />
                <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: '#f8fafc', margin: '10px 0 4px' }}>
                  {selectedReward.title}
                </h4>
                <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
                  {selectedReward.desc}
                </p>
              </div>

              <div style={{ background: '#090c10', border: '1px solid #1e293b', borderRadius: 6, padding: '12px 14px', margin: '14px 0', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', marginBottom: 4 }}>
                  <span>Current Balance:</span>
                  <span style={{ color: '#fbbf24' }}>{availablePoints.toLocaleString()} Points</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', marginBottom: 4 }}>
                  <span>Reward Cost:</span>
                  <span style={{ color: '#f87171' }}>-{selectedReward.points.toLocaleString()} Points</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f8fafc', fontWeight: 'bold', borderTop: '1px solid #334155', paddingTop: 6 }}>
                  <span>Remaining Balance:</span>
                  <span style={{ color: '#4ade80' }}>{(availablePoints - selectedReward.points).toLocaleString()} Points</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setSelectedReward(null)}
                  className="btn-arcade btn-arcade-brown"
                  style={{ fontSize: 9 }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRedeem}
                  className="btn-arcade btn-arcade-green"
                  style={{ fontSize: 9 }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Confirm Redeem</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ArcadeLayout>
  );
}
