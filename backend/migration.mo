import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  type OldActor = {
    themes : Map.Map<Text, Theme>;
    userPreferences : Map.Map<Principal, UserPreferences>;
    readingProgress : Map.Map<Principal, ReadingProgress>;
    checklists : Map.Map<Principal, Map.Map<Text, Checklist>>;
    flashcardSets : Map.Map<Principal, Map.Map<Text, FlashcardSet>>;
    peerSupportWall : Map.Map<Text, PeerSupportPost>;
    voiceNotes : Map.Map<Principal, Map.Map<Text, VoiceNoteData>>;
    userProfiles : Map.Map<Principal, UserProfile>;
    loginData : Map.Map<Principal, LoginData>;
  };

  type NewActor = {
    themes : Map.Map<Text, Theme>;
    userPreferences : Map.Map<Principal, UserPreferences>;
    readingProgress : Map.Map<Principal, ReadingProgress>;
    checklists : Map.Map<Principal, Map.Map<Text, Checklist>>;
    flashcardSets : Map.Map<Principal, Map.Map<Text, FlashcardSet>>;
    peerSupportWall : Map.Map<Text, PeerSupportPost>;
    voiceNotes : Map.Map<Principal, Map.Map<Text, VoiceNoteData>>;
    userProfiles : Map.Map<Principal, UserProfile>;
    loginData : Map.Map<Principal, LoginData>;
    certificatesMap : Map.Map<Principal, Certificate>;
  };

  // Types
  type UserType = {
    #studentBelow13;
    #student13to18;
    #adult;
  };

  type Theme = {
    id : Text;
    name : Text;
    colors : {
      background : Text;
      text : Text;
      accent : Text;
      border : Text;
    };
  };

  type UserPreferences = {
    themeId : Text;
    fontSize : Nat;
    colorMode : Text;
    accessibilitySettings : {
      highContrast : Bool;
      fontFamily : Text;
      letterSpacing : Nat;
      focusIndicators : Bool;
      colorBlindMode : Bool;
    };
  };

  type ReadingProgress = {
    wordsRead : Nat;
    totalReadingTime : Nat;
    pagesCompleted : Nat;
    badges : [Text];
    dailyProgress : [(Time.Time, Nat)];
  };

  type ChecklistItem = {
    id : Text;
    title : Text;
    completed : Bool;
    dueDate : ?Time.Time;
    createdAt : Time.Time;
    position : Nat;
  };

  type Checklist = {
    id : Text;
    name : Text;
    items : [ChecklistItem];
    createdAt : Time.Time;
    updatedAt : Time.Time;
    isDefault : Bool;
    repetitions : Nat;
  };

  type Flashcard = {
    id : Text;
    front : Text;
    back : Text;
    difficulty : Text;
    mastered : Bool;
    nextReview : Time.Time;
  };

  type FlashcardSet = {
    id : Text;
    name : Text;
    cards : [Flashcard];
    createdAt : Time.Time;
    updatedAt : Time.Time;
    isDefault : Bool;
  };

  type PeerSupportPost = {
    id : Text;
    author : Text;
    content : Text;
    timestamp : Time.Time;
    isApproved : Bool;
    likes : Nat;
    replies : [Text];
    tags : [Text];
  };

  type VoiceNoteData = {
    id : Text;
    title : Text;
    description : Text;
    recordingTime : Time.Time;
    topics : [Text];
    tags : [Text];
    relatedChecklist : ?Text;
  };

  type UserProfile = {
    name : Text;
    email : ?Text;
    bio : ?Text;
    joinedAt : Time.Time;
    lastActive : Time.Time;
  };

  type LoginData = {
    name : Text;
    email : Text;
    password : Text;
    userType : UserType;
    lastLogin : Time.Time;
  };

  type Certificate = {
    title : Text;
    userName : Text;
    achievementDetail : Text;
    motto : Text;
    muduleName : Text;
    completionPercent : Nat;
    dateCompleted : Time.Time;
    designId : Nat;
    badge : Text;
  };

  public func run(old : OldActor) : NewActor {
    { old with certificatesMap = Map.empty<Principal, Certificate>() };
  };
};
