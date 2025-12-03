import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ChatbotComponent } from './chatbot';
import { FavoritesService } from '../../core/services/favorites';
import { HistoryService } from '../../core/services/history';
import { of } from 'rxjs';

describe('ChatbotComponent', () => {
  let component: ChatbotComponent;
  let fixture: ComponentFixture<ChatbotComponent>;
  let favService: jasmine.SpyObj<FavoritesService>;
  let historyService: jasmine.SpyObj<HistoryService>;

  beforeEach(() => {
    const favSpy = jasmine.createSpyObj('FavoritesService', ['addFavorite', 'listFavorites']);
    const historySpy = jasmine.createSpyObj('HistoryService', ['list']);

    TestBed.configureTestingModule({
      imports: [ChatbotComponent],
      providers: [
        { provide: FavoritesService, useValue: favSpy },
        { provide: HistoryService, useValue: historySpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ChatbotComponent);
    component = fixture.componentInstance;

    favService = TestBed.inject(FavoritesService) as jasmine.SpyObj<FavoritesService>;
    historyService = TestBed.inject(HistoryService) as jasmine.SpyObj<HistoryService>;

    favService.listFavorites.and.returnValue(Promise.resolve([]));
    historyService.list.and.returnValue([]);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open chat and display initial messages', () => {
    component.toggleChat();
    expect(component.open).toBeTrue();
    expect(component.messages.length).toBe(2);
    expect(component.messages[0].text).toContain('Hello');
  });

  it('should respond to greetings', async () => {
    component.input = 'hi';
    await component.sendMessage();
    expect(component.messages[1].text).toContain('Hi!'); 
  });

  it('should handle save command', async () => {
    favService.addFavorite.and.returnValue(Promise.resolve({ lat: 10, lon: 20, savedAt: '' }));
    component.input = 'save 10, 20';
    await component.sendMessage();
    expect(favService.addFavorite).toHaveBeenCalled();
  });

  it('should respond to favorites command', async () => {
    component.input = 'favorites';
    await component.sendMessage();
    expect(favService.listFavorites).toHaveBeenCalled();
  });

  it('should respond to history command', async () => {
    component.input = 'history';
    await component.sendMessage();
    expect(historyService.list).toHaveBeenCalled();
  });

  it('should show unknown command message', async () => {
    component.input = 'unknown';
    await component.sendMessage();
    expect(component.messages[1].text).toContain('didn’t understand');
  });
});
