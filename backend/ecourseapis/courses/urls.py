from django.urls import path, include
from courses.views import CategoryViewSet, CourseViewSet, LessonViewSet
from rest_framework.routers import DefaultRouter

r = DefaultRouter()
r.register('categories', CategoryViewSet)
r.register('courses', CourseViewSet)
r.register('lessons', LessonViewSet)

urlpatterns = [
    path('', include(r.urls)),
]