from django.contrib import admin
from django.db.models import Count
from django.template.response import TemplateResponse
from django.urls import path
from django.utils.safestring import mark_safe

from courses.models import Category, Course, Lesson, Tag, Comment, User
from django import forms
from ckeditor_uploader.widgets import CKEditorUploadingWidget

class LessonForm(forms.ModelForm):
    content = forms.CharField(widget=CKEditorUploadingWidget)

    class Meta:
        model = Lesson
        fields = '__all__'

class LessonAdmin(admin.ModelAdmin):
    list_display = ['id', 'subject', 'active', 'created_date', 'updated_date']
    search_fields = ['subject', 'content']
    list_filter = ['id', 'subject', 'created_date', 'updated_date']
    readonly_fields = ['image_views']
    form = LessonForm

    def image_views(self, lesson):
        return mark_safe(f'<img src="/static/{lesson.image.name}" width="500" />')

    class Media:
        css = {
            'all': ('/static/css/styles.css', )
        }

class MyAdminSite(admin.AdminSite):
    site_header = 'eCourses App Administration'

    def get_urls(self):
        return [
            path('stats/', self.stats_view)
        ] + super().get_urls()

    def stats_view(self, request):
        stats = Category.objects.annotate(count=Count('course__id')).values('id', 'name', 'count')
        return TemplateResponse(request, 'admin/stats.html',
                                {'stats': stats},)

admin_site = MyAdminSite()

admin_site.register(Category)
admin_site.register(Course)
admin_site.register(Lesson, LessonAdmin)
admin_site.register(Tag)
admin_site.register(Comment)
admin_site.register(User)