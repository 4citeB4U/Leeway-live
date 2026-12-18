/*
LEEWAY HEADER — DO NOT REMOVE
REGION: CORE.RUNTIME.CONTRACT
TAG: CORE.RUNTIME.LEEWAYLIVE.PHONE
COLOR_ONION_HEX:
NEON=#64E9FF
FLUO=#36B7FF
PASTEL=#CDEFFF
ICON_ASCII:
family=lucide
glyph=cpu
5WH:
WHAT = Stable execution contract between LeeWay Live UI, model runtime, skills, tools, and media adapters
WHY = Prevents Pages diagnostics from being confused with native Android execution
WHO = LeeWay Industries / Agent Lee
WHERE = src/voice/runtime-contract.js
WHEN = 2026-12-18
HOW = Defines capability states and acceptance gates without binding to one provider implementation
AGENTS:
ASSESS
AUDIT
AGENT_LEE
VERITAS
LICENSE:
MIT
*/
export const CapabilityState=Object.freeze({ABSENT:"ABSENT",PRESENT:"PRESENT",AUTHORIZED:"AUTHORIZED",EXECUTION_VERIFIED:"EXECUTION_VERIFIED",BLOCKED:"BLOCKED"});
export const PhoneRuntimeContract=Object.freeze({
 model:{primary:"Gemma 3n E2B",state:CapabilityState.PRESENT,runtime:"LiteRT/Google AI Edge",execution:"NATIVE_ANDROID_REQUIRED"},
 voiceInput:{baseline:"push-to-talk",browserDiagnostic:"SpeechRecognition when exposed",native:"AudioRecord"},
 voiceOutput:{authority:"4citeB4U/LeeWay-Voice-Fabric",voicePackageId:"agent-lee-voice-one",speechSkill:"leeway-speech-skills-engine",fallback:"VOICE_UNAVAILABLE_NO_IDENTITY_SUBSTITUTION"},
 speechDelivery:{modes:["diplomatic_brief","chief_of_staff_cadence","storyteller_dispatch"],receiptGuardRequired:true,protectedTokenIntegrityRequired:true,epochAuthority:"RealtimeVoiceSession",abortSignalAuthority:"RealtimeVoiceSession",speakerEmbeddingDefault:"DISABLED",profile:"LeeWay-Voice-Fabric/runtime/agent-lee-speech-profile.v1.json"},
 vision:{native:"CameraX/Gemma 3n",browserDiagnostic:"getUserMedia"},
 skills:["moe-skill-master","leeway-dialect-and-executive-presence","leeway-human-conversation","leeway-voice-fabric","leeway-speech-skills-engine","frontier-voice-architecture-selector","acoustic-coprocessor-fabric","realtime-voice-multimodal-infrastructure"],
 skillManifest:{repository:"4citeB4U/LeeWay-Agent-Skills",revision:"2488c213e5d92fbe288c7238b09a0207d7d497da",skillCount:509,mandatoryCoreAlwaysOn:true,speechSpecialistActivation:"ON_SPOKEN_OUTPUT"},
 evidenceLaw:"configured != executed; executed != verified"
});