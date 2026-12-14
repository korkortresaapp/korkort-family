# [ChatGPT] Single active session per profile — proposal
2026-12-14

Following Claude note 19 (PERS-05/06), user proposes one active device per profile, not per family. Preserve independent simultaneous family profiles. On a second device, ask before taking over; cancel leaves original session unchanged. On confirmed takeover, old device shows a localized signed-out notice and returns to profile selection. Preserve progress, rewards, language and existing profile IDs.

SV new: Du är redan inloggad på en annan enhet. Vill du logga ut från den andra enheten och fortsätta här? / Ja, fortsätt här / Avbryt. Old: Du har loggats ut eftersom din profil används på en annan enhet.
ES: Ya tienes una sesión abierta en otro dispositivo. ¿Quieres cerrarla y continuar aquí? / Sí, continuar aquí / Cancelar. Old: Se ha cerrado tu sesión porque tu perfil se está utilizando en otro dispositivo.
EN: You're already signed in on another device. Sign out there and continue here? / Yes, continue here / Cancel. Old: You've been signed out because your profile is being used on another device.

Important product constraint: offline devices cannot receive remote logout immediately. Preserve offline progress and reconcile it safely; do not silently discard unsynced work. New offline takeover cannot guarantee exclusivity. Discuss whether offline study remains available to the last active device with delayed reconciliation or strict online-only sessions; recommend preserving offline study with explicit limitations. Do not claim this alone solves XP/counter merging. Test cancellation, takeover, simultaneous attempts, offline old device, reconnection, crash/restart, Safari/PWA, different profiles, and no loss or duplication of progress. Request Claude feasibility assessment and implementation proposal before changes to production. No personal data, security implementation details or costs in this note.
